        function toggleTheme() {
            const root = document.documentElement;
            const current = root.getAttribute('data-theme') || 'dark';
            const newTheme = current === 'light' ? 'dark' : 'light';
            
            root.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            
            const btn = document.getElementById('theme-toggle');
            if (btn.querySelector('#theme-text')) {
                btn.querySelector('#theme-text').textContent = newTheme === 'light' ? 'Dark' : 'Light';
                const icon = btn.querySelector('[data-lucide]');
                if (icon) {
                    icon.setAttribute('data-lucide', newTheme === 'light' ? 'moon' : 'sun');
                    if (window.lucide) lucide.createIcons();
                }
            } else {
                btn.innerHTML = newTheme === 'light' ? '🌙 Dark' : '☀️ Light';
            }
            
            if (typeof histogramChart !== 'undefined') {
                if (newTheme === 'light') {
                    Chart.defaults.color = '#64748b';
                    histogramChart.options.scales.x.grid.color = 'rgba(0,0,0,0.05)';
                    histogramChart.options.scales.y.grid.color = 'rgba(0,0,0,0.05)';
                    histogramChart.options.plugins.tooltip.backgroundColor = 'rgba(255, 255, 255, 0.9)';
                    histogramChart.options.plugins.tooltip.titleColor = '#0284c7';
                    histogramChart.options.plugins.tooltip.borderColor = 'rgba(0,0,0,0.1)';
                } else {
                    Chart.defaults.color = '#94a3b8';
                    histogramChart.options.scales.x.grid.color = 'rgba(255,255,255,0.05)';
                    histogramChart.options.scales.y.grid.color = 'rgba(255,255,255,0.05)';
                    histogramChart.options.plugins.tooltip.backgroundColor = 'rgba(13, 22, 38, 0.9)';
                    histogramChart.options.plugins.tooltip.titleColor = '#00f0ff';
                    histogramChart.options.plugins.tooltip.borderColor = 'rgba(255,255,255,0.1)';
                }
                histogramChart.update();
            }
            if (typeof qscoreChart !== 'undefined') {
                if (newTheme === 'light') {
                    qscoreChart.options.scales.y.grid.color = 'rgba(0,0,0,0.05)';
                    qscoreChart.options.plugins.tooltip.backgroundColor = 'rgba(255,255,255,0.95)';
                    qscoreChart.options.plugins.tooltip.titleColor = '#0284c7';
                    qscoreChart.options.plugins.tooltip.borderColor = 'rgba(0,0,0,0.1)';
                } else {
                    qscoreChart.options.scales.y.grid.color = 'rgba(255,255,255,0.05)';
                    qscoreChart.options.plugins.tooltip.backgroundColor = 'rgba(20,20,20,0.95)';
                    qscoreChart.options.plugins.tooltip.titleColor = '#ff0039';
                    qscoreChart.options.plugins.tooltip.borderColor = 'rgba(255,255,255,0.1)';
                }
                qscoreChart.update();
            }
            if (typeof poreScanChart !== 'undefined') {
                if (newTheme === 'light') {
                    poreScanChart.options.scales.x.grid.color = 'rgba(0,0,0,0.05)';
                    poreScanChart.options.scales.y.grid.color = 'rgba(0,0,0,0.05)';
                    poreScanChart.options.plugins.tooltip.backgroundColor = 'rgba(255, 255, 255, 0.9)';
                    poreScanChart.options.plugins.tooltip.titleColor = '#0284c7';
                    poreScanChart.options.plugins.tooltip.bodyColor = '#333';
                    poreScanChart.options.plugins.tooltip.borderColor = 'rgba(0,0,0,0.1)';
                    poreScanChart.options.plugins.legend.labels.color = '#64748b';
                } else {
                    poreScanChart.options.scales.x.grid.color = 'rgba(255,255,255,0.05)';
                    poreScanChart.options.scales.y.grid.color = 'rgba(255,255,255,0.05)';
                    poreScanChart.options.plugins.tooltip.backgroundColor = 'rgba(13, 22, 38, 0.9)';
                    poreScanChart.options.plugins.tooltip.titleColor = '#00f0ff';
                    poreScanChart.options.plugins.tooltip.bodyColor = '#fff';
                    poreScanChart.options.plugins.tooltip.borderColor = 'rgba(255,255,255,0.1)';
                    poreScanChart.options.plugins.legend.labels.color = '#94a3b8';
                }
                poreScanChart.update();
            }
            if (typeof barcodeChart !== 'undefined') {
                if (newTheme === 'light') {
                    barcodeChart.options.scales.x.grid.color = 'rgba(0,0,0,0.05)';
                    barcodeChart.options.scales.y.grid.color = 'rgba(0,0,0,0.05)';
                    barcodeChart.options.plugins.tooltip.backgroundColor = 'rgba(255, 255, 255, 0.9)';
                    barcodeChart.options.plugins.tooltip.titleColor = '#10b981';
                    barcodeChart.options.plugins.tooltip.borderColor = 'rgba(0,0,0,0.1)';
                } else {
                    barcodeChart.options.scales.x.grid.color = 'rgba(255,255,255,0.05)';
                    barcodeChart.options.scales.y.grid.color = 'rgba(255,255,255,0.05)';
                    barcodeChart.options.plugins.tooltip.backgroundColor = 'rgba(13, 22, 38, 0.9)';
                    barcodeChart.options.plugins.tooltip.titleColor = '#10b981';
                    barcodeChart.options.plugins.tooltip.borderColor = 'rgba(255,255,255,0.1)';
                }
                barcodeChart.update();
            }
            if (typeof bcoChart !== 'undefined') {
                const light = newTheme === 'light';
                bcoChart.options.scales.x.grid.color = light ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.05)';
                bcoChart.options.plugins.tooltip.backgroundColor = light ? 'rgba(255, 255, 255, 0.9)' : 'rgba(13, 22, 38, 0.9)';
                bcoChart.options.plugins.tooltip.borderColor = light ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)';
                bcoChart.update();
            }
        }

        document.addEventListener('DOMContentLoaded', () => {
            const current = document.documentElement.getAttribute('data-theme') || 'dark';
            const btn = document.getElementById('theme-toggle');
            if (btn && btn.querySelector('#theme-text')) {
                btn.querySelector('#theme-text').textContent = current === 'light' ? 'Dark' : 'Light';
                const icon = btn.querySelector('[data-lucide]');
                if (icon) {
                    icon.setAttribute('data-lucide', current === 'light' ? 'moon' : 'sun');
                }
            } else if (btn) {
                btn.innerHTML = current === 'light' ? '🌙 Dark' : '☀️ Light';
            }
        });

        // Number formatter
        const fmt = new Intl.NumberFormat('en-US');
        
        // Chart.js Setup
        const isLight = document.documentElement.getAttribute('data-theme') === 'light';
        Chart.defaults.color = isLight ? '#64748b' : '#94a3b8';
        Chart.defaults.font.family = "'Inter', sans-serif";
        
        const ctx = document.getElementById('histogramChart').getContext('2d');
        const histogramChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: [],
                datasets: [{
                    label: 'Reads',
                    data: [],
                    backgroundColor: 'rgba(0, 240, 255, 0.2)',
                    borderColor: 'rgba(0, 240, 255, 0.8)',
                    borderWidth: 1,
                    borderRadius: 4,
                    hoverBackgroundColor: 'rgba(0, 240, 255, 0.4)'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: {
                        grid: { color: isLight ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.05)' }
                    },
                    y: {
                        beginAtZero: true,
                        grid: { color: isLight ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.05)' },
                        ticks: {
                            callback: function(value) {
                                return value > 1000 ? (value/1000).toFixed(1) + 'k' : value;
                            }
                        }
                    }
                },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: isLight ? 'rgba(255, 255, 255, 0.9)' : 'rgba(13, 22, 38, 0.9)',
                        titleColor: isLight ? '#0284c7' : '#00f0ff',
                        padding: 10,
                        borderColor: isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)',
                        borderWidth: 1
                    }
                },
                animation: { duration: 500 }
            }
        });

        const qCtx = document.getElementById('qscoreChart').getContext('2d');
        const qscoreChart = new Chart(qCtx, {
            type: 'bar',
            data: {
                labels: [],
                datasets: [{
                    label: 'Reads',
                    data: [],
                    backgroundColor: 'rgba(255, 0, 57, 0.2)', // accent-rose
                    borderColor: 'rgba(255, 0, 57, 0.8)',
                    borderWidth: 1,
                    borderRadius: 4,
                    barPercentage: 1.0,
                    categoryPercentage: 1.0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: {
                        grid: { display: false, drawBorder: false },
                        ticks: { maxRotation: 45, minRotation: 45, autoSkip: true, maxTicksLimit: 20 }
                    },
                    y: {
                        beginAtZero: true,
                        grid: { color: isLight ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.05)', drawBorder: false },
                        ticks: {
                            callback: function(value) { return fmt.format(value); }
                        }
                    }
                },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: isLight ? 'rgba(255,255,255,0.95)' : 'rgba(20,20,20,0.95)',
                        titleColor: isLight ? '#0284c7' : '#ff0039',
                        padding: 10,
                        borderColor: isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)',
                        borderWidth: 1
                    }
                },
                animation: { duration: 500 }
            },
            plugins: [{
                id: 'minQScoreLine',
                afterDraw: (chart) => {
                    if (chart.config.options.minQScoreIndex !== undefined) {
                        const ctx = chart.ctx;
                        const yAxis = chart.scales.y;
                        // Read the theme at draw time so the line follows theme toggles
                        const lightNow = document.documentElement.getAttribute('data-theme') === 'light';
                        
                        // Get the exact bar element for the first passing bin
                        const meta = chart.getDatasetMeta(0);
                        if (!meta.data || !meta.data[chart.config.options.minQScoreIndex]) return;
                        
                        const bar = meta.data[chart.config.options.minQScoreIndex];
                        // X coordinate is the left edge of the passing bar
                        let x = bar.x - (bar.width / 2);
                        
                        // Clamp x to not go completely outside the chart area
                        x = Math.max(chart.chartArea.left, x);
                        
                        ctx.save();
                        ctx.beginPath();
                        ctx.moveTo(x, yAxis.top);
                        ctx.lineTo(x, yAxis.bottom);
                        ctx.lineWidth = 2;
                        ctx.strokeStyle = lightNow ? 'rgba(0,0,0,0.5)' : 'rgba(255,255,255,0.5)';
                        ctx.setLineDash([5, 5]);
                        ctx.stroke();
                        
                        ctx.fillStyle = lightNow ? 'rgba(0,0,0,0.7)' : 'rgba(255,255,255,0.7)';
                        ctx.font = "12px 'Inter', sans-serif";
                        
                        // Adjust text position so it doesn't get clipped on the left
                        let textX = x + 5;
                        if (textX < chart.chartArea.left) textX = chart.chartArea.left + 5;
                        
                        ctx.fillText("Min Q-Score", textX, yAxis.top + 15);
                        ctx.restore();
                    }
                }
            }]
        });

        const bCtx = document.getElementById('barcodeChart').getContext('2d');
        const barcodeChart = new Chart(bCtx, {
            type: 'bar',
            data: {
                labels: [],
                datasets: [{
                    label: 'Reads',
                    data: [],
                    backgroundColor: 'rgba(16, 185, 129, 0.2)', // emerald
                    borderColor: 'rgba(16, 185, 129, 0.8)',
                    borderWidth: 1,
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: {
                        grid: { display: false, drawBorder: false },
                        ticks: { maxRotation: 90, minRotation: 45, autoSkip: false }
                    },
                    y: {
                        beginAtZero: true,
                        grid: { color: isLight ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.05)', drawBorder: false },
                        ticks: {
                            callback: function(value) { return fmt.format(value); }
                        }
                    }
                },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: isLight ? 'rgba(255,255,255,0.95)' : 'rgba(20,20,20,0.95)',
                        titleColor: isLight ? '#10b981' : '#10b981',
                        padding: 10,
                        borderColor: isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)',
                        borderWidth: 1
                    }
                },
                animation: { duration: 500 }
            }
        });

        const bcoCtx = document.getElementById('bcoChart').getContext('2d');
        const bcoChart = new Chart(bcoCtx, {
            type: 'bar',
            data: {
                labels: [],
                datasets: [{
                    label: 'Reads',
                    data: [],
                    backgroundColor: 'rgba(16, 185, 129, 0.2)',
                    borderColor: 'rgba(16, 185, 129, 0.8)',
                    borderWidth: 1,
                    borderRadius: 4
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: {
                        beginAtZero: true,
                        grid: { color: isLight ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.05)', drawBorder: false },
                        ticks: { callback: function(value) { return fmt.format(value); } }
                    },
                    y: {
                        grid: { display: false, drawBorder: false },
                        ticks: { autoSkip: false }
                    }
                },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: isLight ? 'rgba(255,255,255,0.95)' : 'rgba(20,20,20,0.95)',
                        titleColor: '#10b981',
                        padding: 10,
                        borderColor: isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)',
                        borderWidth: 1,
                        callbacks: {
                            afterLabel: function(ctx) {
                                const s = bcoSamples[ctx.dataIndex];
                                return s ? `${s.fwd} / ${s.rev}` : '';
                            }
                        }
                    }
                },
                animation: { duration: 500 }
            }
        });

        const pCtx = document.getElementById('poreScanChart').getContext('2d');
        const poreScanChart = new Chart(pCtx, {
            type: 'bar',
            data: {
                labels: [],
                datasets: [
                    { label: 'Sequencing', data: [], backgroundColor: 'rgba(16, 185, 129, 0.2)', borderColor: 'rgba(16, 185, 129, 0.8)', borderWidth: 1, borderRadius: 4 },
                    { label: 'Available', data: [], backgroundColor: 'rgba(0, 240, 255, 0.2)', borderColor: 'rgba(0, 240, 255, 0.8)', borderWidth: 1, borderRadius: 4 },
                    { label: 'Inactive', data: [], backgroundColor: 'rgba(255, 0, 57, 0.2)', borderColor: 'rgba(255, 0, 57, 0.8)', borderWidth: 1, borderRadius: 4 }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: {
                        stacked: true,
                        grid: { color: isLight ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.05)' }
                    },
                    y: {
                        stacked: true,
                        beginAtZero: true,
                        grid: { color: isLight ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.05)' }
                    }
                },
                plugins: {
                    legend: {
                        display: true,
                        labels: { color: isLight ? '#64748b' : '#94a3b8' }
                    },
                    tooltip: {
                        backgroundColor: isLight ? 'rgba(255, 255, 255, 0.9)' : 'rgba(13, 22, 38, 0.9)',
                        titleColor: isLight ? '#0284c7' : '#00f0ff',
                        bodyColor: isLight ? '#333' : '#fff',
                        padding: 10,
                        borderColor: isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)',
                        borderWidth: 1
                    }
                },
                animation: { duration: 500 }
            }
        });

        function formatBases(bases) {
            if (bases >= 1e9) return (bases / 1e9).toFixed(2) + ' Gb';
            if (bases >= 1e6) return (bases / 1e6).toFixed(2) + ' Mb';
            if (bases >= 1e3) return (bases / 1e3).toFixed(2) + ' kb';
            return fmt.format(bases);
        }

        // Flow cell check results older than this are highlighted as stale
        const FC_CHECK_STALE_HOURS = 24;

        function formatDateTime(date) {
            return date.toLocaleString(undefined, {
                year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
            });
        }

        function formatAge(hours) {
            if (hours < 1) return 'less than an hour ago';
            if (hours < 48) return `${Math.floor(hours)} h ago`;
            return `${Math.floor(hours / 24)} days ago`;
        }

        let currentTab = 'main';

        function switchTab(tabId) {
            document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
            document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));

            document.getElementById('tab-' + tabId).classList.add('active');
            const tabBtn = document.querySelector(`.tab-btn[data-tab="${tabId}"]`);
            if (tabBtn) tabBtn.classList.add('active');
            
            currentTab = tabId;
            if (tabId === 'bco-demux') bcoLastFetch = 0;
            updateStats(); // Poll immediately on switch
        }


        function renderStats(data) {
const statusBadge = document.getElementById('connection-status');
                    
                    if (data.active) {
                        statusBadge.innerText = data.state.toUpperCase() === 'RUNNING' ? 'SEQUENCING' : data.state.toUpperCase();
                        
                        if (data.state === 'Paused' || data.state === 'Pausing') {
                            statusBadge.className = "badge paused";
                        } else {
                            statusBadge.className = "badge active";
                        }
                        
                        if (document.getElementById('pos-name')) {
                            document.getElementById('pos-name').innerText = data.position;
                        }
                        
                        if (document.getElementById('fc-id')) {
                            document.getElementById('fc-id').innerText = data.flow_cell_id || '--';
                        }
                        
                        const fcCheckEl = document.getElementById('fc-check-result');
                        if (fcCheckEl) {
                            if (data.last_fc_check_pores !== null && data.last_fc_check_pores !== undefined) {
                                let when = '';
                                let stale = false;
                                if (data.last_fc_check_time) {
                                    const checkedAt = new Date(data.last_fc_check_time * 1000);
                                    const ageHours = (Date.now() - checkedAt.getTime()) / 3600000;
                                    stale = ageHours > FC_CHECK_STALE_HOURS;
                                    when = ` (checked ${formatDateTime(checkedAt)}, ${formatAge(ageHours)})`;
                                }
                                fcCheckEl.innerText = `${stale ? '⚠️' : '✅'} Last Flow Cell Check: ${fmt.format(data.last_fc_check_pores)} Pores Available${when}`;
                                fcCheckEl.classList.toggle('fc-check-stale', stale);
                                fcCheckEl.title = stale ? 'This result is more than a day old and may not reflect the current flow cell state.' : '';
                                fcCheckEl.style.display = "block";
                            } else {
                                fcCheckEl.style.display = "none";
                            }
                        }
                        
                        if (document.getElementById('run-id')) {
                            document.getElementById('run-id').innerText = data.run_id || '--';
                        }
                        if (document.getElementById('run-state')) {
                            const stateEl = document.getElementById('run-state');
                            stateEl.innerText = data.state;
                            if (data.state === 'Running') {
                                stateEl.classList.add('state-pulse');
                            } else {
                                stateEl.classList.remove('state-pulse');
                            }
                        }
                        if (document.getElementById('run-exp')) {
                            document.getElementById('run-exp').innerText = data.experiment || '--';
                        }
                        if (document.getElementById('run-sample')) {
                            document.getElementById('run-sample').innerText = data.sample || '--';
                        }
                        if (document.getElementById('run-kit')) {
                            document.getElementById('run-kit').innerText = data.kit || '--';
                        }
                        if (document.getElementById('run-model')) {
                            document.getElementById('run-model').innerText = data.model || 'Off';
                        }


                        // Yields
                        document.getElementById('bases-val').innerText = formatBases(data.yield.bases);
                        document.getElementById('reads-val').innerText = fmt.format(data.yield.reads);
                        
                        // N50 and Temp
                        document.getElementById('n50-val').innerText = fmt.format(Math.round(data.read_length.n50));
                        document.getElementById('temp-val').innerText = data.temperature ? data.temperature.toFixed(1) : '--';

                        // Pores
                        const seq = data.pores.sequencing || 0;
                        const avail = data.pores.available || 0;
                        const inact = data.pores.inactive || 0;
                        const total = seq + avail + inact;
                        
                        document.getElementById('pore-total').innerText = fmt.format(total);
                        if (total > 0) {
                            document.getElementById('val-seq').innerText = `${fmt.format(seq)} (${Math.round(seq / total * 100)}%)`;
                            document.getElementById('val-avail').innerText = `${fmt.format(avail)} (${Math.round(avail / total * 100)}%)`;
                            document.getElementById('val-inact').innerText = `${fmt.format(inact)} (${Math.round(inact / total * 100)}%)`;
                        } else {
                            document.getElementById('val-seq').innerText = '0 (0%)';
                            document.getElementById('val-avail').innerText = '0 (0%)';
                            document.getElementById('val-inact').innerText = '0 (0%)';
                        }
                        if(total > 0) {
                            document.getElementById('bar-seq').style.width = (seq / total * 100) + '%';
                            document.getElementById('bar-avail').style.width = (avail / total * 100) + '%';
                            document.getElementById('bar-inact').style.width = (inact / total * 100) + '%';
                        }

                        // Histogram
                        if (data.read_length.unavailable) {
                            document.getElementById('n50-val').innerText = 'Data Unavailable';
                            if (histogramChart.data.labels.length === 0) {
                                // Add a dummy message in chart if empty
                                histogramChart.data.labels = ['Unavailable'];
                                histogramChart.data.datasets[0].data = [0];
                                histogramChart.update();
                            }
                        } else if (data.read_length.histogram && data.read_length.histogram.length > 0) {
                            let totalReads = data.read_length.histogram.reduce((sum, bin) => sum + bin.count, 0);
                            let cutoffIndex = data.read_length.histogram.length - 1;
                            
                            if (totalReads > 0) {
                                let cumulative = 0;
                                const target = totalReads * 0.99;
                                for (let i = 0; i < data.read_length.histogram.length; i++) {
                                    cumulative += data.read_length.histogram[i].count;
                                    if (cumulative >= target) {
                                        // Add a small buffer of 2 bins for visual padding
                                        cutoffIndex = Math.min(i + 2, data.read_length.histogram.length - 1);
                                        break;
                                    }
                                }
                                
                                // Ensure we at least show up to N50 if it exists
                                const n50 = data.read_length.n50 || 0;
                                for (let i = cutoffIndex; i < data.read_length.histogram.length; i++) {
                                    if (data.read_length.histogram[i].start <= n50) {
                                        cutoffIndex = Math.min(i + 1, data.read_length.histogram.length - 1);
                                    } else {
                                        break;
                                    }
                                }
                            }

                            const labels = [];
                            const counts = [];
                            for (let i = 0; i <= cutoffIndex; i++) {
                                const bin = data.read_length.histogram[i];
                                const startLabel = bin.start >= 1000 ? (bin.start/1000) + 'k' : bin.start;
                                const endLabel = bin.end >= 1000 ? (bin.end/1000) + 'k' : bin.end;
                                labels.push(`${startLabel}-${endLabel}`);
                                counts.push(bin.count);
                            }
                            histogramChart.data.labels = labels;
                            histogramChart.data.datasets[0].data = counts;
                            histogramChart.update();
                        }

                        // Q-Score Histogram
                        if (data.qscore && data.qscore.unavailable) {
                            if (qscoreChart.data.labels.length === 0) {
                                qscoreChart.data.labels = ['Unavailable'];
                                qscoreChart.data.datasets[0].data = [0];
                                qscoreChart.update();
                            }
                        } else if (data.qscore && data.qscore.histogram && data.qscore.histogram.length > 0) {
                            const qLabels = [];
                            const qCounts = [];
                            const bgColors = [];
                            const borderColors = [];
                            
                            // Ensure min_qscore bin exists for visualization if it's smaller than the lowest read
                            if (data.min_qscore !== null && data.min_qscore !== undefined && data.qscore.histogram.length > 0) {
                                const minStart = Math.floor(data.qscore.histogram[0].start);
                                const targetMin = Math.floor(data.min_qscore);
                                if (minStart > targetMin) {
                                    for (let i = minStart - 1; i >= targetMin; i--) {
                                        data.qscore.histogram.unshift({ start: i, count: 0 });
                                    }
                                }
                            }
                            
                            let firstPassIndex = -1;
                            
                            data.qscore.histogram.forEach((bin, idx) => {
                                qLabels.push(`Q${Math.floor(bin.start)}`);
                                qCounts.push(bin.count);
                                
                                const isPass = data.min_qscore !== null && data.min_qscore !== undefined 
                                    ? bin.start >= data.min_qscore 
                                    : true; // Default to pass if no min_qscore found
                                    
                                if (isPass && firstPassIndex === -1 && data.min_qscore !== null) {
                                    firstPassIndex = idx;
                                }
                                    
                                bgColors.push(isPass ? 'rgba(0, 240, 255, 0.2)' : 'rgba(255, 0, 57, 0.2)');
                                borderColors.push(isPass ? 'rgba(0, 240, 255, 0.8)' : 'rgba(255, 0, 57, 0.8)');
                            });
                            
                            qscoreChart.config.options.minQScoreIndex = firstPassIndex !== -1 ? firstPassIndex : undefined;
                            qscoreChart.data.labels = qLabels;
                            qscoreChart.data.datasets[0].data = qCounts;
                            qscoreChart.data.datasets[0].backgroundColor = bgColors;
                            qscoreChart.data.datasets[0].borderColor = borderColors;
                            qscoreChart.update();
                        }

                        // Pore Scans Stacked Bar
                        if (data.pore_scans && data.pore_scans.length > 0) {
                            const times = [];
                            const seqs = [];
                            const avails = [];
                            const inacts = [];
                            data.pore_scans.forEach(scan => {
                                times.push(scan.time);
                                seqs.push(scan.sequencing);
                                avails.push(scan.available);
                                inacts.push(scan.inactive);
                            });
                            poreScanChart.data.labels = times;
                            poreScanChart.data.datasets[0].data = seqs;
                            poreScanChart.data.datasets[1].data = avails;
                            poreScanChart.data.datasets[2].data = inacts;
                            poreScanChart.update();
                        }

                        // Barcode Chart Logic
                        const barcodeTabBtn = document.getElementById('tab-btn-barcodes');
                        if (data.barcoding) {
                            if (barcodeTabBtn) barcodeTabBtn.style.display = 'inline-block';
                            
                            if (data.barcodes_unavailable) {
                                if (barcodeChart.data.labels.length === 0) {
                                    barcodeChart.data.labels = ['Unavailable'];
                                    barcodeChart.data.datasets[0].data = [0];
                                    barcodeChart.update();
                                }
                            } else if (data.barcodes && data.barcodes.length > 0) {
                                const bLabels = [];
                                const bCounts = [];
                                data.barcodes.forEach(b => {
                                    bLabels.push(b.barcode.replace('barcode', 'BC'));
                                    bCounts.push(b.reads);
                                });
                                barcodeChart.data.labels = bLabels;
                                barcodeChart.data.datasets[0].data = bCounts;
                                barcodeChart.update();
                            }
                        } else {
                            if (barcodeTabBtn) barcodeTabBtn.style.display = 'none';
                        }
                    } else {
                        statusBadge.innerText = "OFFLINE: " + (data.status || "Unknown Error");
                        statusBadge.className = "badge offline";
                    }
                    
                    if (data.gpu) {
                        document.getElementById('gpu-temp-val').innerText = data.gpu.temp;
                        document.getElementById('gpu-usage-val').innerText = data.gpu.usage;
                    }
                    
                    document.getElementById('last-update').innerText = "Last updated: " + data.timestamp + " (Polling every 10s)";
                
        }

        // ---- BCO dual-barcode demux (live) ----
        const BCO_POLL_MS = 60000;
        let bcoSamples = [];
        let bcoLastFetch = 0;

        function bcoPosition() {
            const sel = document.getElementById('pos-select');
            return sel ? sel.value : '';
        }

        function setBcoMessage(text, isError) {
            const el = document.getElementById('bco-message');
            el.textContent = text || '';
            el.classList.toggle('error', !!isError);
        }

        function renderBco(data) {
            const results = document.getElementById('bco-results');
            const status = document.getElementById('bco-status');
            const clearBtn = document.getElementById('bco-clear');
            const downloadBtn = document.getElementById('bco-download');
            downloadBtn.style.display = (data.success && data.has_samplesheet) ? '' : 'none';
            if (!data.success) {
                results.style.display = 'none';
                clearBtn.style.display = 'none';
                status.textContent = '';
                setBcoMessage(data.message || 'BCO demux unavailable.', true);
                return;
            }
            if (!data.has_samplesheet) {
                results.style.display = 'none';
                clearBtn.style.display = 'none';
                status.textContent = `Run ${data.run_id}`;
                setBcoMessage('Upload the samplesheet for this run to start counting.', false);
                return;
            }
            clearBtn.style.display = '';
            let msg = `Samplesheet: ${data.filename} (${data.samples.length} samples)`;
            if (!data.output_readable) msg += ' · output folder not readable by the dashboard';
            setBcoMessage(msg, !data.output_readable);

            let st = `${data.files_done}/${data.files_total} FASTQ files counted`;
            if (data.last_file_time) st += ` · latest ${formatDateTime(new Date(data.last_file_time * 1000))}`;
            if (data.processing) st += ' · counting…';
            status.textContent = st;

            const summary = document.getElementById('bco-summary');
            summary.replaceChildren();
            const pct = n => data.total > 0 ? ` (${(100 * n / data.total).toFixed(1)}%)` : '';
            [
                ['Reads', data.total, ''],
                ['Assigned', data.assigned, pct(data.assigned)],
                ['Other pairs', data.other_pairs, pct(data.other_pairs)],
                ['One end only', data.one_end, pct(data.one_end)],
                ['No barcode', data.no_barcode, pct(data.no_barcode)]
            ].forEach(([label, n, p]) => {
                const span = document.createElement('span');
                span.append(label + ': ');
                const strong = document.createElement('strong');
                strong.textContent = fmt.format(n || 0);
                span.append(strong, p);
                summary.append(span);
            });

            const pos = bcoPosition();
            downloadBtn.href = '/api/bco_demux/summary.tsv' + (pos ? '?position=' + encodeURIComponent(pos) : '');
            const fileState = document.getElementById('bco-file-state');
            fileState.classList.toggle('error', !!data.summary_error);
            if (data.summary_path) {
                fileState.textContent = `Summary file written to the run folder: ${data.summary_path.split('/').pop()}`;
            } else if (data.summary_error) {
                fileState.textContent = `Summary file could not be written: ${data.summary_error}`;
            } else if (data.run_finished) {
                fileState.textContent = 'Run complete: the summary file is written once the last FASTQ files are counted.';
            } else {
                fileState.textContent = 'A summary file is written to the run folder when the run and basecalling are complete.';
            }

            bcoSamples = data.samples;
            bcoChart.data.labels = data.samples.map(s => s.sample_id);
            bcoChart.data.datasets[0].data = data.samples.map(s => s.reads);
            document.getElementById('bco-chart-wrap').style.height = Math.max(300, data.samples.length * 22 + 60) + 'px';
            bcoChart.resize();
            bcoChart.update();
            results.style.display = '';
        }

        function updateBcoDemux(force) {
            if (!force && Date.now() - bcoLastFetch < BCO_POLL_MS) return;
            bcoLastFetch = Date.now();
            const pos = bcoPosition();
            fetch('/api/bco_demux' + (pos ? '?position=' + encodeURIComponent(pos) : ''))
                .then(r => r.json())
                .then(renderBco)
                .catch(err => setBcoMessage('Failed to load BCO demux stats: ' + err, true));
        }

        function uploadBcoSamplesheet() {
            const input = document.getElementById('bco-file');
            const file = input.files && input.files[0];
            if (!file) { setBcoMessage('Choose a samplesheet file first.', true); return; }
            if (file.size > 1024 * 1024) { setBcoMessage('Samplesheet is too large (max 1 MB).', true); return; }
            file.text().then(content => fetch('/api/bco_demux/samplesheet', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    position: bcoPosition(),
                    filename: file.name,
                    content: content
                })
            }))
                .then(r => r.json())
                .then(res => {
                    setBcoMessage(res.message, !res.success);
                    if (res.success) { input.value = ''; updateBcoDemux(true); }
                })
                .catch(err => setBcoMessage('Upload failed: ' + err, true));
        }

        function clearBcoSamplesheet() {
            if (!confirm('Remove the samplesheet and the counts for this run?')) return;
            fetch('/api/bco_demux/samplesheet', {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ position: bcoPosition() })
            })
                .then(r => r.json())
                .then(res => { setBcoMessage(res.message, !res.success); updateBcoDemux(true); })
                .catch(err => setBcoMessage('Failed: ' + err, true));
        }

        function updateStats() {
            if (currentTab === 'bco-demux') updateBcoDemux(false);
            const targetPos = document.getElementById('pos-select') ? document.getElementById('pos-select').value : '';
            let url = '/api/stats?tab=' + currentTab;
            if (targetPos) {
                url += '&position=' + encodeURIComponent(targetPos);
            }
            fetch(url)
                .then(response => response.json())
                .then(data => renderStats(data))
                .catch(err => {
                    console.error("Fetch error:", err);
                    const statusBadge = document.getElementById('connection-status');
                    if (statusBadge) {
                        statusBadge.innerText = "DISCONNECTED";
                        statusBadge.className = "badge offline";
                    }
                });
        }

        function startFlowCellCheck() {
            if (confirm("🩺 Are you sure you want to run a Flow Cell Check (Platform QC)? This will interrupt any active sequencing.")) {
                fetch('/api/flow_cell_check', { 
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ position: document.getElementById('pos-select') ? document.getElementById('pos-select').value : '' })
                })
                    .then(response => response.json())
                    .then(res => {
                        alert(res.message);
                        updateStats();
                    })
                    .catch(err => {
                        alert("Error starting flow cell check.");
                    });
            }
        }

        // Reads a whole-number input and enforces its min/max attributes (browsers don't on .value)
        function readIntegerInput(id, label) {
            const el = document.getElementById(id);
            const value = Number(el.value);
            const min = el.min !== '' ? Number(el.min) : -Infinity;
            const max = el.max !== '' ? Number(el.max) : Infinity;
            if (el.value.trim() === '' || !Number.isInteger(value) || value < min || value > max) {
                alert(`${label} must be a whole number between ${el.min} and ${el.max}.`);
                el.focus();
                return null;
            }
            return value;
        }

        function startRun() {
            const runDuration = readIntegerInput('run-duration', 'Run duration (hours)');
            if (runDuration === null) return;
            const minQscore = readIntegerInput('min-qscore', 'Minimum Q-score');
            if (minQscore === null) return;

            if (confirm("⚠️ WARNING: You are about to START a new sequencing run with the configured settings. Do you want to proceed?")) {

                const payload = {
                    position: document.getElementById('pos-select') ? document.getElementById('pos-select').value : '',
                    experiment_name: document.getElementById('exp-name').value,
                    sample_name: document.getElementById('sample-name').value,
                    output_dir: document.getElementById('out-dir').value,
                    run_duration: runDuration,
                    lib_kit: document.getElementById('lib-kit').value,
                    basecall_model: document.getElementById('bc-model').value,
                    save_pod5: document.getElementById('save-pod5').checked,
                    save_fastq: document.getElementById('save-fastq').checked,
                    save_bam: document.getElementById('save-bam').checked,
                    min_qscore: minQscore
                };

                fetch('/api/start', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                })
                    .then(response => response.json())
                    .then(res => {
                        alert(res.message);
                        updateStats();
                    })
                    .catch(err => {
                        alert("Error sending start command.");
                    });
            }
        }

        function pauseRun() {
            if (confirm("⏸ Are you sure you want to PAUSE the current sequencing run?")) {
                fetch('/api/pause', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ position: document.getElementById('pos-select') ? document.getElementById('pos-select').value : '' })
                })
                    .then(response => response.json())
                    .then(res => {
                        alert(res.message);
                        updateStats();
                    })
                    .catch(err => {
                        alert("Error sending pause command.");
                    });
            }
        }

        function resumeRun() {
            if (confirm("▶️ Are you sure you want to RESUME the paused sequencing run?")) {
                fetch('/api/resume', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ position: document.getElementById('pos-select') ? document.getElementById('pos-select').value : '' })
                })
                    .then(response => response.json())
                    .then(res => {
                        alert(res.message);
                        updateStats();
                    })
                    .catch(err => {
                        alert("Error sending resume command.");
                    });
            }
        }

        function stopRun() {
            if (confirm("🚨 WARNING: Are you sure you want to STOP the sequencing run? (This will stop data acquisition but allow basecalling to finish)")) {
                fetch('/api/stop', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ position: document.getElementById('pos-select') ? document.getElementById('pos-select').value : '' })
                })
                    .then(response => response.json())
                    .then(res => {
                        alert(res.message);
                        updateStats();
                    })
                    .catch(err => {
                        alert("Error sending stop command.");
                    });
            }
        }

        // PERFORMANCE OPTIMIZATION: Only poll when the dashboard tab is active/visible
        let pollInterval = null;

        function startPolling() {
            if (pollInterval) {
                clearInterval(pollInterval);
            }
            pollInterval = setInterval(updateStats, 10000);
        }
        
        function stopPolling() {
            if (pollInterval) {
                clearInterval(pollInterval);
                pollInterval = null;
            }
        }

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                stopPolling();
            } else {
                updateStats(); // Fetch immediately when returning
                startPolling();
            }
        });

        function fetchPositions() {
            fetch('/api/positions')
                .then(response => response.json())
                .then(data => {
                    const select = document.getElementById('pos-select');
                    if (data.success && data.positions && data.positions.length > 0) {
                        const currentVal = select.value;
                        select.innerHTML = '';
                        data.positions.forEach(pos => {
                            const option = document.createElement('option');
                            option.value = pos;
                            option.textContent = pos;
                            select.appendChild(option);
                        });
                        if (currentVal && data.positions.includes(currentVal)) {
                            select.value = currentVal;
                        }
                    } else {
                        select.innerHTML = '<option value="">No Positions Found</option>';
                    }
                })
                .catch(err => console.error("Error fetching positions:", err));
        }

        function fetchProtocolOptions() {
            const pos = document.getElementById('pos-select') ? document.getElementById('pos-select').value : '';
            if (!pos) return;
            
            fetch('/api/protocol_options?position=' + encodeURIComponent(pos))
                .then(response => response.json())
                .then(data => {
                    if (data.success) {
                        const kitSelect = document.getElementById('lib-kit');
                        const modelSelect = document.getElementById('bc-model');
                        
                        if (kitSelect && data.kits.length > 0) {
                            const currentKit = kitSelect.value;
                            kitSelect.innerHTML = '';
                            
                            // Map known kits to short friendly labels
                            const shortLabels = {
                                "SQK-LSK114": "Ligation",
                                "SQK-RAD114": "Rapid",
                                "SQK-NBD114.24": "Native Barcoding 24",
                                "SQK-NBD114.96": "Native Barcoding 96",
                                "SQK-ULK114": "Ultra-Long",
                                "SQK-16S114.24": "16S"
                            };

                            data.kits.forEach(kit => {
                                const option = document.createElement('option');
                                option.value = kit;
                                // Append short label if known
                                option.textContent = shortLabels[kit] ? `${kit} (${shortLabels[kit]})` : kit;
                                kitSelect.appendChild(option);
                            });
                            if (data.kits.includes(currentKit)) kitSelect.value = currentKit;
                        }
                        
                        if (modelSelect && data.models.length > 0) {
                            const currentModel = modelSelect.value;
                            modelSelect.innerHTML = '';
                            data.models.forEach(model => {
                                const option = document.createElement('option');
                                option.value = model;
                                option.textContent = model.replace('.cfg', '');
                                modelSelect.appendChild(option);
                            });
                            const offOption = document.createElement('option');
                            offOption.value = 'off';
                            offOption.textContent = 'Off (No Basecalling)';
                            modelSelect.appendChild(offOption);
                            
                            if (data.models.includes(currentModel) || currentModel === 'off') {
                                modelSelect.value = currentModel;
                            }
                        }
                    }
                })
                .catch(err => console.error("Error fetching protocol options:", err));
        }

        document.getElementById('pos-select').addEventListener('change', () => {
            bcoLastFetch = 0;
            updateStats();
            fetchProtocolOptions();
        });

        function toggleSafeguard() {
            const toggle = document.getElementById('safeguard-toggle');
            const btn = document.getElementById('tab-btn-controls');
            if (toggle.checked) {
                btn.style.display = 'inline-block';
                fetchProtocolOptions();
            } else {
                btn.style.display = 'none';
                // If they hide it while currently on the tab, switch them back to main
                if (currentTab === 'experimental') {
                    switchTab('main');
                }
            }
        }

        // Initial setup
        fetchPositions();
        setInterval(fetchPositions, 60000); // Check for new positions every 60s
        startPolling();