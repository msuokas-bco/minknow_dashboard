from flask import Flask

def create_app():
    app = Flask(__name__, template_folder='../templates', static_folder='../static')
    
    from .routes import bp as main_bp
    app.register_blueprint(main_bp)

    # Count BCO demux runs in the background so the end-of-run summary is
    # written even when nobody has the dashboard open
    from . import bco_demux
    bco_demux.start_background_loop()
    
    return app
