import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from config import Config

def send_otp_email(to_email, otp):
    if not Config.MAIL_USERNAME or not Config.MAIL_PASSWORD:
        print(f"[MOCK EMAIL] To: {to_email}, OTP: {otp}")
        print("Warning: MAIL_USERNAME or MAIL_PASSWORD not set. Email not sent.")
        return

    try:
        msg = MIMEMultipart()
        # "Auth Service" as Sender Name
        msg["From"] = f"Auth Service <{Config.MAIL_USERNAME}>"
        msg["To"] = to_email
        msg["Subject"] = "Kode OTP Login Startorch Academy"

        # Body matching the screenshot
        body = (
            f"Kode OTP Anda: {otp}\n"
            f"Berlaku 5 menit.\n\n"
            f"Jika Anda tidak merasa login, abaikan email ini."
        )
        msg.attach(MIMEText(body, "plain"))

        server = smtplib.SMTP(Config.MAIL_SERVER, Config.MAIL_PORT)
        server.starttls()
        server.login(Config.MAIL_USERNAME, Config.MAIL_PASSWORD)
        text = msg.as_string()
        server.sendmail(Config.MAIL_USERNAME, to_email, text)
        server.quit()
        
        print(f"Email sent successfully to {to_email}")
    except Exception as e:
        print(f"Failed to send email: {e}")
        # We don't raise here to allow the OTP flow to 'succeed' even if email fails (for dev purposes),
        # but in prod we might want to handle this differently.
