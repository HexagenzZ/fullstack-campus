from database.database import get_db
from datetime import datetime
import psycopg2.extras


class AuthRepo:

    def create_user(self, email, password_hash):
        conn = get_db()
        cur = conn.cursor()
        cur.execute(
            "INSERT INTO users (email, password_hash) VALUES (%s, %s)",
            (email, password_hash)
        )
        conn.commit()
        cur.close(); conn.close()

    def get_user_by_email(self, email):
        conn = get_db()
        cur = conn.cursor(cursor_factory=psycopg2.extras.DictCursor)
        cur.execute("SELECT * FROM users WHERE email=%s", (email,))
        user = cur.fetchone()
        cur.close(); conn.close()
        return user

    def create_otp(self, user_id, otp, expired_at):
        conn = get_db()
        cur = conn.cursor()
        cur.execute(
            """
            INSERT INTO otp_codes (user_id, otp_code, expired_at)
            VALUES (%s, %s, %s)
            """,
            (user_id, otp, expired_at)
        )
        conn.commit()
        cur.close(); conn.close()

    def count_active_otp(self, user_id):
        conn = get_db()
        cur = conn.cursor()
        cur.execute(
            """
            SELECT COUNT(*) FROM otp_codes
            WHERE user_id=%s
              AND is_used=false
              AND expired_at > %s
            """,
            (user_id, datetime.utcnow())
        )
        count = cur.fetchone()[0]
        cur.close(); conn.close()
        return count

    def verify_otp(self, user_id, otp):
        conn = get_db()
        cur = conn.cursor()

        cur.execute(
            """
            SELECT id FROM otp_codes
            WHERE user_id=%s AND otp_code=%s
              AND is_used=false AND expired_at > %s
            """,
            (user_id, otp, datetime.utcnow())
        )

        row = cur.fetchone()
        if not row:
            cur.close(); conn.close()
            return False

        cur.execute(
            "UPDATE otp_codes SET is_used=true WHERE id=%s",
            (row[0],)
        )
        conn.commit()
        cur.close(); conn.close()
        return True
