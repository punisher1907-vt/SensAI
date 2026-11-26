import os

from flask import Flask, session
from flask_cors import CORS

from extensions import db
from auth import auth_bp

# Your existing modules (NO CHANGE)
from app.resume_analyzer.routes import resume_bp
from app.interview_prep import interview_prep_bp
from app.roadmap import roadmap_bp
from app.marketinsights.routes import market_bp


def create_app():
    app = Flask(__name__)

    # 🔥 CORS FIX
    CORS(
        app,
        supports_credentials=True,
        origins=[
            "http://localhost:5173",
            "http://127.0.0.1:5173",
            "http://localhost:5174",
            "http://127.0.0.1:5174",
        ],
    )

    # 🔐 Session Secret Key
    app.config["SECRET_KEY"] = "super-secret-key"

    # 🔥 Session settings
    app.config["SESSION_COOKIE_SAMESITE"] = "Lax"
    app.config["SESSION_COOKIE_SECURE"] = False

        # 🗄️ SQL Server Connection
    app.config["SQLALCHEMY_DATABASE_URI"] = (
        "mssql+pyodbc://@HPVICTUSOP\\SQLEXPRESS2025/SensAI_DB?"
        "driver=ODBC+Driver+18+for+SQL+Server&trusted_connection=yes&TrustServerCertificate=yes")
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

    # Init DB
    db.init_app(app)

    # Register feature routes
    app.register_blueprint(resume_bp)
    app.register_blueprint(interview_prep_bp)
    app.register_blueprint(roadmap_bp)
    app.register_blueprint(market_bp)

    # 🔐 Auth routes
    app.register_blueprint(auth_bp, url_prefix="/auth")

    # ✅ FIXED: Proper indentation
    @app.route("/check-session")
    def check_session():
        if "user_id" in session:
            return {
                "msg": "Logged in",
                "username": session.get("username")
            }
        return {"msg": "Not logged in"}, 401

    # Test route
    @app.route("/ping")
    def ping():
        return {"message": "SensAI backend running"}

    return app


# Create app
app = create_app()

# Import models
from models import User

# Create tables
with app.app_context():
    db.create_all()


# Run server
if __name__ == "__main__":
    app.run(debug=True, port=5000)
