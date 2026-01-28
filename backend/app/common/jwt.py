import jwt
from datetime import datetime, timedelta
from config import Config


def generate_token(user_id, email):
    payload = {
        "sub": str(user_id),
        "email": email,
        "iat": datetime.utcnow(),
        "exp": datetime.utcnow() + timedelta(seconds=Config.JWT_EXPIRED)
    }

    return jwt.encode(
        payload,
        Config.SECRET_KEY,
        algorithm="HS256"
    )


def verify_token(token):
    try:
        payload = jwt.decode(
            token,
            Config.SECRET_KEY,
            algorithms=["HS256"]
        )
        return payload

    except jwt.ExpiredSignatureError:
        return {
            "error": "Token expired"
        }
    except jwt.InvalidTokenError:
        return {
            "error": "Invalid token"
        }

