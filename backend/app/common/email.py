import smtplib
import random
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from config import Config

def generate_otp():
    return str(random.randint(100000, 999999))


def send_otp_email(to_email, otp):
    msg = MIMEMultipart()
    msg["From"] = Config.MAIL_USERNAME
    msg["To"] = to_email
    msg["Subject"] = "Kode OTP Login"

    body = f"""
    Kode OTP kamu adalah: {otp}

    Jangan bagikan ke siapa pun.
    """
    msg.attach(MIMEText(body, "plain"))

    server = smtplib.SMTP(Config.MAIL_SERVER, Config.MAIL_PORT)
    server.starttls()
    server.login(Config.MAIL_USERNAME, Config.MAIL_PASSWORD)
    server.send_message(msg)
    server.quit()
