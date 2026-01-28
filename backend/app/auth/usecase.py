from werkzeug.security import generate_password_hash, check_password_hash
from datetime import datetime, timedelta
import random

from .repo import AuthRepo
from common.jwt import generate_token
from common.mail import send_otp_email


class AuthUsecase:
    def __init__(self):
        self.repo = AuthRepo()

    def register(self, email, password):
        password_hash = generate_password_hash(password)
        self.repo.create_user(email, password_hash)

    def login(self, email, password):
        user = self.repo.get_user_by_email(email)
        if not user:
            raise Exception("Invalid email or password")

        if not check_password_hash(user["password_hash"], password):
            raise Exception("Invalid email or password")

        self._generate_otp(user["id"], user["email"])

    def request_otp(self, email):
        user = self.repo.get_user_by_email(email)
        if not user:
            raise Exception("User not found")

        active = self.repo.count_active_otp(user["id"])
        if active >= 3:
            raise Exception("OTP limit reached")

        self._generate_otp(user["id"], user["email"])

    def verify_otp(self, email, otp):
        user = self.repo.get_user_by_email(email)
        if not user:
            raise Exception("User not found")

        valid = self.repo.verify_otp(user["id"], otp)
        if not valid:
            raise Exception("Invalid or expired OTP")

        return generate_token(user["id"], user["email"])

    def _generate_otp(self, user_id, email):
        otp = str(random.randint(100000, 999999))
        expired_at = datetime.utcnow() + timedelta(minutes=5)

        self.repo.create_otp(user_id, otp, expired_at)
        
        # Send via email
        send_otp_email(email, otp)

        print("OTP:", otp)
