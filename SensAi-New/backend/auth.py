from flask import Blueprint, request, jsonify, session
from models import User, bcrypt
from extensions import db

auth_bp = Blueprint("auth", __name__)

# =========================
# REGISTER (POST)
# =========================
@auth_bp.route("/register", methods=["POST"])
def register():

    data = request.get_json()

    username = data.get("username")
    email = data.get("email")
    password = data.get("password")

    if not username or not email or not password:
        return {"msg": "All fields are required"}, 400

    # Check if user already exists
    if User.query.filter_by(email=email).first():
        return {"msg": "User already exists"}, 400

    # Create user
    user = User(username=username, email=email)
    user.set_password(password)

    db.session.add(user)
    db.session.commit()

    # 🔥 AUTO LOGIN AFTER REGISTER
    session["user_id"] = user.id
    session["username"] = user.username

    return {
        "msg": "Registered successfully",
        "username": user.username
    }


# =========================
# LOGIN (POST)
# =========================
@auth_bp.route("/login", methods=["POST"])
def login():

    data = request.get_json()

    email = data.get("email")
    password = data.get("password")

    user = User.query.filter_by(email=email).first()

    if not user:
        return {"msg": "User not found"}, 404

    if not user.check_password(password):
        return {"msg": "Wrong password"}, 401

    # ✅ Store session
    session["user_id"] = user.id
    session["username"] = user.username

    return {
        "msg": "Login successful",
        "username": user.username
    }


# =========================
# LOGOUT
# =========================
@auth_bp.route("/logout", methods=["POST"])
def logout():
    session.clear()
    return {"msg": "Logged out"}


# =========================
# GET CURRENT USER (FOR AUTO-FILL)
# =========================
@auth_bp.route("/me", methods=["GET"])
def get_current_user():
    if "user_id" not in session:
        return {"error": "Not logged in"}, 401

    return {
        "username": session.get("username")
    }