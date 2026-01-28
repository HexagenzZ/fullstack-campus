from datetime import datetime

class User:
    def __init__(self, id, email, password_hash):
        self.id = id
        self.email = email
        self.password_hash = password_hash


class OTPLogin:
    def __init__(self, email, otp, expired_at):
        self.email = email
        self.otp = otp
        self.expired_at = expired_at
