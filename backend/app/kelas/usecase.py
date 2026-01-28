from flask import jsonify, make_response
from .repo import KelasRepo
from .model import Kelas

class KelasUsecase:

    def __init__(self):
        self.repo = KelasRepo()

    def get_all(self):
        data = self.repo.get_all()
        return make_response(jsonify([dict(row) for row in data]), 200)

    def get_by_id(self, id):
        row = self.repo.get_by_id(id)
        if not row:
            return make_response(jsonify({"error": "Kelas not found"}), 404)
        return make_response(jsonify(dict(row)), 200)

    def create(self, data):
        # Validation
        if not data:
             return make_response(jsonify({"error": "No data provided"}), 400)

        m_id = data.get("mahasiswa_id")
        mk_id = data.get("matakuliah_id")
        sem = data.get("semester")

        if not m_id or not mk_id or not sem:
            return make_response(jsonify({"error": "mahasiswa_id, matakuliah_id, semester required"}), 400)

        kelas = Kelas(mahasiswa_id=m_id, matakuliah_id=mk_id, semester=sem)
        try:
            self.repo.create(kelas)
            return make_response(jsonify({"message": "Kelas created"}), 201)
        except Exception as e:
            print(f"Error creating kelas: {e}")
            return make_response(jsonify({"error": "Failed to create kelas (check if IDs exist)"}), 500)

    def update(self, id, data):
        m_id = data.get("mahasiswa_id")
        mk_id = data.get("matakuliah_id")
        sem = data.get("semester")

        kelas = Kelas(mahasiswa_id=m_id, matakuliah_id=mk_id, semester=sem)
        try:
            self.repo.update(id, kelas)
            return make_response(jsonify({"message": "Kelas updated"}), 200)
        except Exception as e:
             print(f"Error updating kelas: {e}")
             return make_response(jsonify({"error": "Failed to update kelas"}), 500)

    def delete(self, id):
        self.repo.delete(id)
        return make_response(jsonify({"message": "Kelas deleted"}), 200)
