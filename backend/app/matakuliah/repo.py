from database.database import get_db
import psycopg2.extras

class MatakuliahRepo:

    def get_all(self):
        conn = get_db()
        cur = conn.cursor(cursor_factory=psycopg2.extras.DictCursor)
        cur.execute("SELECT * FROM matakuliah ORDER BY id")
        data = cur.fetchall()
        cur.close()
        conn.close()
        return [dict(d) for d in data]

    def get_by_id(self, id):
        conn = get_db()
        cur = conn.cursor(cursor_factory=psycopg2.extras.DictCursor)
        cur.execute("SELECT * FROM matakuliah WHERE id=%s", (id,))
        data = cur.fetchone()
        cur.close()
        conn.close()
        return dict(data) if data else None

    def create(self, mk):
        conn = get_db()
        cur = conn.cursor(cursor_factory=psycopg2.extras.DictCursor)
        cur.execute(
            """
            INSERT INTO matakuliah (kode, nama_matakuliah, sks)
            VALUES (%s, %s, %s)
            RETURNING id, kode, nama_matakuliah AS nama, sks, created_at
            """,
            (mk.kode, mk.nama, mk.sks)
        )
        new = cur.fetchone()
        conn.commit()
        cur.close()
        conn.close()
        return dict(new) if new else None

    def update(self, id, mk):
        conn = get_db()
        cur = conn.cursor(cursor_factory=psycopg2.extras.DictCursor)
        cur.execute(
            """
            UPDATE matakuliah
            SET kode=%s, nama_matakuliah=%s, sks=%s
            WHERE id=%s
            RETURNING id, kode, nama_matakuliah AS nama, sks, created_at
            """,
            (mk.kode, mk.nama, mk.sks, id)
        )
        updated = cur.fetchone()
        conn.commit()
        cur.close()
        conn.close()
        return dict(updated) if updated else None

    def delete(self, id):
        conn = get_db()
        cur = conn.cursor()
        cur.execute("DELETE FROM matakuliah WHERE id=%s RETURNING id", (id,))
        res = cur.fetchone()
        conn.commit()
        cur.close()
        conn.close()
        return bool(res)
