from flask import Flask
from app.routes import create_blueprints

def create_app():
    app = Flask(__name__)
    create_blueprints(app)
    return app