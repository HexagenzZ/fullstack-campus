from flask import Blueprint, request, jsonify
from .usecase import AuthUsecase

auth_bp = Blueprint("auth", __name__, url_prefix="/auth")
usecase = AuthUsecase()


@auth_bp.post("/register")
def register():
    data = request.json
    try:
        usecase.register(data["email"], data["password"])
        return jsonify({"message": "User registered"})
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@auth_bp.post("/login")
def login():
    data = request.json
    try:
        usecase.login(data["email"], data["password"])
        return jsonify({
            "message": "OTP sent to email (valid 5 minutes)"
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 401


@auth_bp.post("/request-otp")
def request_otp():
    data = request.json
    try:
        usecase.request_otp(data["email"])
        return jsonify({
            "message": "OTP resent to email"
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@auth_bp.post("/verify-otp")
def verify_otp():
    data = request.json
    try:
        token = usecase.verify_otp(data["email"], data["otp"])
        return jsonify({"token": token})
    except Exception as e:
        return jsonify({"error": str(e)}), 401

