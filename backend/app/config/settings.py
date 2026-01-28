import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    DB_HOST = os.getenv("DB_HOST", "localhost")
    DB_PORT = os.getenv("DB_PORT", "5432")
    DB_NAME = os.getenv("DB_NAME", "campus")
    DB_USER = os.getenv("DB_USER", "mahasiswa")
    DB_PASSWORD = os.getenv("DB_PASSWORD", "mahasiswa")

    SECRET_KEY = os.getenv("SECRET_KEY", "super-secret-key")
    JWT_EXPIRED = 60 * 60

    MAIL_SERVER = "smtp.gmail.com"
    MAIL_PORT = 587
    # Kalo mau langsung di sini tanpa .env, isi di bawah ini:
    # Jangan lupa pakai App Password ya, bukan password login biasa.
    # MAIL_USERNAME = "your-email@gmail.com"
    # MAIL_PASSWORD = "your-app-password"
    
    MAIL_USERNAME = os.getenv("MAIL_USERNAME")
    MAIL_PASSWORD = os.getenv("MAIL_PASSWORD")
