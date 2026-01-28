from functools import wraps
from flask import request, jsonify, g
from .jwt import verify_token


def jwt_required(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        auth_header = request.headers.get("Authorization")

        if not auth_header:
            return jsonify({"error": "Token required"}), 401

        if not auth_header.startswith("Bearer "):
            return jsonify({"error": "Invalid token format"}), 401

        token = auth_header.split(" ", 1)[1]
        
        payload = verify_token(token)
        
        if not payload or payload.get("error"):
            return jsonify({"error": "Invalid or expired token"}), 401

        user_id = payload.get("sub")
        if not user_id:
            return jsonify({"error": "Invalid token payload"}), 401

        g.user_id = user_id
        g.user_email = payload.get("email")

        return func(*args, **kwargs)

    return wrapper

