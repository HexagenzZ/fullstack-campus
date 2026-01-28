from database.database import get_db
import psycopg2.extras

class MahasiswaRepo:

    def get_all(self):
        conn = get_db()
        cur = conn.cursor(cursor_factory=psycopg2.extras.DictCursor)

        cur.execute("SELECT * FROM mahasiswa ORDER BY id")
        rows = cur.fetchall()

        cur.close()
        conn.close()
        return rows

    def get_by_id(self, id):
        conn = get_db()
        cur = conn.cursor(cursor_factory=psycopg2.extras.DictCursor)

        cur.execute("SELECT * FROM mahasiswa WHERE id=%s", (id,))
        row = cur.fetchone()

        cur.close()
        conn.close()
        return row

    def create(self, mahasiswa):
        conn = get_db()
        cur = conn.cursor()

        cur.execute("""
            INSERT INTO mahasiswa (nim, nama, jurusan)
            VALUES (%s, %s, %s)
        """, (mahasiswa.nim, mahasiswa.nama, mahasiswa.jurusan))

        conn.commit()
        cur.close()
        conn.close()

    def update(self, id, mahasiswa):
        conn = get_db()
        cur = conn.cursor()

        cur.execute("""
            UPDATE mahasiswa
            SET nim=%s, nama=%s, jurusan=%s
            WHERE id=%s
        """, (mahasiswa.nim, mahasiswa.nama, mahasiswa.jurusan, id))

        conn.commit()
        cur.close()
        conn.close()

    def delete(self, id):
        conn = get_db()
        cur = conn.cursor()

        cur.execute("DELETE FROM mahasiswa WHERE id=%s", (id,))
        conn.commit()

        cur.close()
        conn.close()
