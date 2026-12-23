
from app.routes.home import home_bp

def create_blueprints(app):
    app.register_blueprint(home_bp)
