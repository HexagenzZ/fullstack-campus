from flask import Flask
from flask_cors import CORS

from auth.handler import auth_bp
from mahasiswa.handler import mahasiswa_bp
from kelas.handler import kelas_bp
from matakuliah.handler import matakuliah_bp

def create_app():
    app = Flask(__name__)

    CORS(
        app,
        resources={r"/*": {"origins": ["http://localhost:3000", "http://127.0.0.1:3000", "*"]}},
        supports_credentials=True,
        methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        allow_headers=["Content-Type", "Authorization"]
    )

    app.register_blueprint(auth_bp, url_prefix="/auth")
    app.register_blueprint(mahasiswa_bp, url_prefix="/mahasiswa")
    app.register_blueprint(kelas_bp, url_prefix="/kelas")
    app.register_blueprint(matakuliah_bp, url_prefix="/matakuliah")

    return app

app = create_app()

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)

