"""Live statistics for BCO combinatorial dual-barcode demultiplexing.

Reads the FASTQ files MinKNOW writes to <run output>/fastq_pass and counts
reads per F/R barcode pair, mirroring the assignment rules of bco_demux.py
(cutadapt -e 0 -g file:barcodes.fasta with linked adapters F...RC(R) and
their reverse complements, followed by -m/-M on the trimmed length):

* exact matches only (N never matches), case-insensitive
* the F barcode may occur anywhere in the read (non-anchored); the leftmost
  occurrence is used, and RC(R) must occur somewhere after it (again leftmost)
* reverse-oriented reads carry R ... RC(F)
* when several samples match, the first one in samplesheet order wins, and
  the forward orientation wins over the reverse one for the same sample
* the length filter applies to the insert between the barcodes

Only classification and counting happen here: no reads are written.
"""
import csv
import fcntl
import glob
import gzip
import io
import json
import logging
import os
import re
import sqlite3
import threading
import time
import zlib

STATE_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.realpath(__file__))), 'state')
DB_PATH = os.path.join(STATE_DIR, 'cache.db')
LOCK_PATH = os.path.join(STATE_DIR, 'bco_demux.lock')

# Keep these in sync with BCO_demux/bco_demux.py
FORWARD_BARCODES = {
    "F1":  "TACAACACTCGT", "F2":  "ACGCGTACCATA", "F3":  "GGTCACCTCCAT",
    "F4":  "GGAGAAGAAGAA", "F5":  "ACCACAGAAGAA", "F6":  "CTCTAGGAAGAA",
    "F7":  "CATGCCGAAGAA", "F8":  "CCGTTACAAGAA", "F9":  "AACCTGTTCAGA",
    "F10": "TTGTCCTTAGGA"
}
REVERSE_BARCODES = {
    "R1":  "GTCCACGAGTGA", "R2":  "TGTCTGCTGTGA", "R3":  "ACGCTCTTGTGA",
    "R4":  "CTGACATTCTGA", "R5":  "TGAACCGATTGA", "R6":  "TTCGTGAGTTGA",
    "R7":  "GATTGCAGTTGA", "R8":  "AAGAAGCCTTGA", "R9":  "TCCTGCGATTGG",
    "R10": "GACTCTGGTTGG", "R11": "TAAGTGTCTTGG", "R12": "AACCTAACTGCG"
}

# Length windows (trimmed insert) from BCO_demux/config.yaml
PROJECTS = {
    "16S": (1200, 1700),
    "ITS": (200, 2000),
    "none": None,
}

MAX_SHEET_BYTES = 1024 * 1024
MAX_SHEET_ROWS = len(FORWARD_BARCODES) * len(REVERSE_BARCODES)
# A file is counted once it has not been modified for this long
FILE_SETTLE_SECONDS = 120
# Minimum interval between scans of the output directory per run
SCAN_INTERVAL_SECONDS = 60

_UNSAFE_CHARS = re.compile(r"[^\w\-]")
_COMPLEMENT = str.maketrans("ACGTN", "TGCAN")


def reverse_complement(seq):
    return seq.translate(_COMPLEMENT)[::-1]


_F_RC = {k: reverse_complement(v) for k, v in FORWARD_BARCODES.items()}
_R_RC = {k: reverse_complement(v) for k, v in REVERSE_BARCODES.items()}
_BC_LEN = 12


# ---------------------------------------------------------------- samplesheet

def parse_samplesheet(text, filename):
    """Validate a samplesheet the same way bco_demux.load_samplesheet() does.

    Returns [{'sample_id', 'fwd', 'rev'}, ...] in file order. Raises ValueError
    with a user-facing message on any problem."""
    ext = os.path.splitext(filename or "")[1].lower()
    if ext == ".tsv":
        delimiter = "\t"
    elif ext == ".csv":
        delimiter = ","
    else:
        raise ValueError("Samplesheet must be a .tsv or .csv file.")
    if len(text.encode("utf-8")) > MAX_SHEET_BYTES:
        raise ValueError("Samplesheet is too large (max 1 MB).")

    reader = csv.DictReader(io.StringIO(text.lstrip("﻿")), delimiter=delimiter)
    required = {"SampleID", "ForwardBarcode", "ReverseBarcode"}
    missing = required - set(reader.fieldnames or [])
    if missing:
        raise ValueError(f"Samplesheet is missing column(s): {', '.join(sorted(missing))}.")

    samples, seen_ids, seen_pairs = [], set(), set()
    for lineno, row in enumerate(reader, start=2):
        raw_id = (row.get("SampleID") or "").strip()
        fwd = (row.get("ForwardBarcode") or "").strip().upper()
        rev = (row.get("ReverseBarcode") or "").strip().upper()
        if not raw_id and not fwd and not rev:
            continue
        if not raw_id:
            raise ValueError(f"Line {lineno}: SampleID is empty.")
        sample_id = _UNSAFE_CHARS.sub("_", raw_id)
        if sample_id in seen_ids:
            raise ValueError(f"Line {lineno}: duplicate SampleID '{sample_id}'.")
        if fwd not in FORWARD_BARCODES:
            raise ValueError(f"Line {lineno} ('{sample_id}'): unknown ForwardBarcode '{fwd}' (use F1–F10).")
        if rev not in REVERSE_BARCODES:
            raise ValueError(f"Line {lineno} ('{sample_id}'): unknown ReverseBarcode '{rev}' (use R1–R12).")
        if (fwd, rev) in seen_pairs:
            raise ValueError(f"Line {lineno} ('{sample_id}'): duplicate barcode combination {fwd}/{rev}.")
        seen_ids.add(sample_id)
        seen_pairs.add((fwd, rev))
        samples.append({"sample_id": sample_id, "fwd": fwd, "rev": rev})
        if len(samples) > MAX_SHEET_ROWS:
            raise ValueError(f"Samplesheet has more than {MAX_SHEET_ROWS} samples.")

    if not samples:
        raise ValueError("Samplesheet contains no samples.")
    return samples


# ------------------------------------------------------------- classification

def classify(seq, length_window=None):
    """Find every F/R pair the read matches.

    Returns (candidates, any_barcode): candidates is a list of
    (fwd, rev, orientation 'f'|'r', passes_length) in a fixed order;
    any_barcode tells whether at least one barcode was seen at all."""
    seq = seq.upper()
    candidates = []
    any_barcode = False

    # Forward orientation: F ... RC(R)
    f_ends = {}
    for name, bc in FORWARD_BARCODES.items():
        pos = seq.find(bc)
        if pos >= 0:
            f_ends[name] = pos + _BC_LEN
    # Reverse orientation: R ... RC(F)
    r_ends = {}
    for name, bc in REVERSE_BARCODES.items():
        pos = seq.find(bc)
        if pos >= 0:
            r_ends[name] = pos + _BC_LEN

    if f_ends or r_ends:
        any_barcode = True
        if f_ends:
            for rname, rc in _R_RC.items():
                last = seq.rfind(rc)
                if last < 0:
                    continue
                for fname, f_end in f_ends.items():
                    if last >= f_end:
                        insert = seq.find(rc, f_end) - f_end
                        candidates.append((fname, rname, 'f', _passes(insert, length_window)))
        if r_ends:
            for fname, rc in _F_RC.items():
                last = seq.rfind(rc)
                if last < 0:
                    continue
                for rname, r_end in r_ends.items():
                    if last >= r_end:
                        insert = seq.find(rc, r_end) - r_end
                        candidates.append((fname, rname, 'r', _passes(insert, length_window)))
    elif any(seq.find(rc) >= 0 for rc in _R_RC.values()) or any(seq.find(rc) >= 0 for rc in _F_RC.values()):
        any_barcode = True

    return candidates, any_barcode


def _passes(length, window):
    if window is None:
        return True
    return window[0] <= length <= window[1]


def _candidate_key(candidates):
    return "|".join(f"{f}/{r}:{o}:{int(p)}" for f, r, o, p in candidates)


def _parse_key(key):
    out = []
    for part in key.split("|"):
        pair, o, p = part.split(":")
        f, r = pair.split("/")
        out.append((f, r, o, p == "1"))
    return out


def count_fastq_gz(path, length_window=None):
    """Classify every read of a (gzipped) FASTQ file.

    Returns {"total", "no_barcode", "one_end", "cand": {candidate_key: n}}.
    Raises EOFError / OSError / zlib.error if the file is incomplete."""
    counts = {"total": 0, "no_barcode": 0, "one_end": 0, "cand": {}}
    cand = counts["cand"]
    opener = gzip.open if path.endswith(".gz") else open
    with opener(path, "rt", errors="replace") as fh:
        for i, line in enumerate(fh):
            if i % 4 != 1:
                continue
            counts["total"] += 1
            candidates, any_bc = classify(line.rstrip("\r\n"), length_window)
            if candidates:
                key = _candidate_key(candidates)
                cand[key] = cand.get(key, 0) + 1
            elif any_bc:
                counts["one_end"] += 1
            else:
                counts["no_barcode"] += 1
    return counts


def summarize(file_counts, samples):
    """Resolve candidate counts against the samplesheet, in sheet order."""
    order = {}
    for idx, s in enumerate(samples):
        order[(s["fwd"], s["rev"], 'f')] = (idx, 0)
        order[(s["fwd"], s["rev"], 'r')] = (idx, 1)
    per_sample = [0] * len(samples)
    res = {"total": 0, "no_barcode": 0, "one_end": 0, "other_pairs": 0, "length_filtered": 0}
    for c in file_counts:
        for k in ("total", "no_barcode", "one_end"):
            res[k] += c.get(k, 0)
        for key, n in c.get("cand", {}).items():
            best = None
            for f, r, o, ok in _parse_key(key):
                rank = order.get((f, r, o))
                if rank is not None and (best is None or rank < best[0]):
                    best = (rank, ok)
            if best is None:
                res["other_pairs"] += n
            elif best[1]:
                per_sample[best[0][0]] += n
            else:
                res["length_filtered"] += n
    res["samples"] = [
        {"sample_id": s["sample_id"], "fwd": s["fwd"], "rev": s["rev"], "reads": per_sample[i]}
        for i, s in enumerate(samples)
    ]
    res["assigned"] = sum(per_sample)
    return res


# ------------------------------------------------------------------ storage

def _db():
    os.makedirs(STATE_DIR, exist_ok=True)
    conn = sqlite3.connect(DB_PATH, timeout=15.0)
    conn.execute("CREATE TABLE IF NOT EXISTS bco_config (run_id TEXT PRIMARY KEY, samplesheet TEXT, filename TEXT, project TEXT, updated REAL)")
    conn.execute("CREATE TABLE IF NOT EXISTS bco_files (run_id TEXT, path TEXT, size INTEGER, mtime REAL, project TEXT, counts TEXT, PRIMARY KEY (run_id, path))")
    return conn


def get_config(run_id):
    with _db() as conn:
        row = conn.execute("SELECT samplesheet, filename, project FROM bco_config WHERE run_id=?", (run_id,)).fetchone()
    if not row:
        return None
    return {"samples": json.loads(row[0]), "filename": row[1], "project": row[2]}


def save_config(run_id, samples, filename, project):
    with _db() as conn:
        conn.execute("INSERT OR REPLACE INTO bco_config (run_id, samplesheet, filename, project, updated) VALUES (?, ?, ?, ?, ?)",
                     (run_id, json.dumps(samples), filename, project, time.time()))


def clear_config(run_id):
    with _db() as conn:
        conn.execute("DELETE FROM bco_config WHERE run_id=?", (run_id,))
        conn.execute("DELETE FROM bco_files WHERE run_id=?", (run_id,))


def _load_file_rows(run_id, project):
    with _db() as conn:
        rows = conn.execute("SELECT path, size, mtime, counts FROM bco_files WHERE run_id=? AND project=?",
                            (run_id, project)).fetchall()
    return {r[0]: (r[1], r[2], r[3]) for r in rows}


# --------------------------------------------------------------- processing

def list_fastq_files(output_path):
    if not output_path:
        return []
    pattern = os.path.join(output_path, "fastq_pass", "**", "*.fastq*")
    return sorted(p for p in glob.glob(pattern, recursive=True)
                  if p.endswith((".fastq", ".fastq.gz")) and os.path.isfile(p))


_threads = {}
_last_scan = {}
_threads_lock = threading.Lock()


def _process_run(run_id, output_path, project):
    lock_fh = None
    try:
        os.makedirs(STATE_DIR, exist_ok=True)
        lock_fh = open(LOCK_PATH, "w")
        try:
            fcntl.flock(lock_fh, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except OSError:
            return  # another worker is already counting
        window = PROJECTS.get(project)
        done = _load_file_rows(run_id, project)
        now = time.time()
        for path in list_fastq_files(output_path):
            try:
                st = os.stat(path)
            except OSError:
                continue
            if now - st.st_mtime < FILE_SETTLE_SECONDS:
                continue
            prev = done.get(path)
            if prev and prev[0] == st.st_size and prev[1] == st.st_mtime:
                continue
            try:
                counts = count_fastq_gz(path, window)
            except (EOFError, OSError, zlib.error) as e:
                logging.debug(f"BCO demux: skipping incomplete file {path}: {e}")
                continue
            with _db() as conn:
                conn.execute("INSERT OR REPLACE INTO bco_files (run_id, path, size, mtime, project, counts) VALUES (?, ?, ?, ?, ?, ?)",
                             (run_id, path, st.st_size, st.st_mtime, project, json.dumps(counts)))
            logging.info(f"BCO demux: counted {counts['total']} reads in {os.path.basename(path)} (pid {os.getpid()})")
    except Exception as e:
        logging.error(f"BCO demux processing failed for run {run_id}: {e}")
    finally:
        if lock_fh:
            lock_fh.close()


def ensure_processing(run_id, output_path, project):
    """Start a background scan of new FASTQ files unless one is running or ran recently."""
    with _threads_lock:
        t = _threads.get(run_id)
        if t and t.is_alive():
            return True
        if time.time() - _last_scan.get(run_id, 0) < SCAN_INTERVAL_SECONDS:
            return False
        _last_scan[run_id] = time.time()
        t = threading.Thread(target=_process_run, args=(run_id, output_path, project), daemon=True)
        _threads[run_id] = t
        t.start()
        return True


def get_status(run_id, output_path):
    """Everything the BCO Demux tab shows for one run."""
    cfg = get_config(run_id)
    result = {"run_id": run_id, "has_samplesheet": bool(cfg), "output_path": output_path}
    if not cfg:
        return result
    project = cfg["project"]
    processing = ensure_processing(run_id, output_path, project)
    rows = _load_file_rows(run_id, project)
    files = list_fastq_files(output_path)
    file_counts = [json.loads(rows[p][2]) for p in files if p in rows]
    result.update(summarize(file_counts, cfg["samples"]))
    result.update({
        "project": project,
        "filename": cfg["filename"],
        "files_done": len(file_counts),
        "files_total": len(files),
        "processing": processing,
        "last_file_time": max((rows[p][1] for p in files if p in rows), default=None),
        "output_readable": bool(output_path) and os.access(output_path, os.R_OK),
    })
    return result
