from flask import jsonify, make_response, current_app
from .repo import MatakuliahRepo
from .model import Matakuliah

class MatakuliahUsecase:

    def __init__(self):
        self.repo = MatakuliahRepo()

    def get_all(self):
        rows = self.repo.get_all()
        return make_response(jsonify(rows), 200)

    def get_by_id(self, id):
        row = self.repo.get_by_id(id)
        if not row:
            return make_response(jsonify({"error": "matakuliah not found"}), 404)
        return make_response(jsonify(row), 200)

    def create(self, data):
        # protect against None
        if not isinstance(data, dict):
            return make_response(jsonify({"error": "invalid json body"}), 400)

        # accept either "nama" or "nama_matakuliah"
        nama = data.get("nama") or data.get("nama_matakuliah")
        kode = data.get("kode")
        sks = data.get("sks")

        # validation
        if not kode or not nama or sks is None:
            return make_response(jsonify({
                "error": "required fields: kode, nama (or nama_matakuliah), sks"
            }), 400)

        try:
            sks = int(sks)
        except (ValueError, TypeError):
            return make_response(jsonify({"error": "sks must be integer"}), 400)

        mk = Matakuliah(kode=kode, nama=nama, sks=sks)
        try:
            new = self.repo.create(mk)
            return make_response(jsonify(new), 201)
        except Exception as e:
            current_app.logger.exception("create matakuliah failed")
            return make_response(jsonify({"error": "internal server error"}), 500)

    def update(self, id, data):
        if not isinstance(data, dict):
            return make_response(jsonify({"error": "invalid json body"}), 400)

        nama = data.get("nama") or data.get("nama_matakuliah")
        kode = data.get("kode")
        sks = data.get("sks")

        if sks is not None:
            try:
                sks = int(sks)
            except (ValueError, TypeError):
                return make_response(jsonify({"error": "sks must be integer"}), 400)

        mk = Matakuliah(kode=kode, nama=nama, sks=sks)
        try:
            updated = self.repo.update(id, mk)
            if not updated:
                return make_response(jsonify({"error": "matakuliah not found"}), 404)
            return make_response(jsonify(updated), 200)
        except Exception:
            current_app.logger.exception("update matakuliah failed")
            return make_response(jsonify({"error": "internal server error"}), 500)

    def delete(self, id):
        try:
            ok = self.repo.delete(id)
            if not ok:
                return make_response(jsonify({"error": "matakuliah not found"}), 404)
            return make_response(jsonify({"message": "deleted"}), 200)
        except Exception as e:
            current_app.logger.error(f"Delete matakuliah failed: {e}")
            return make_response(jsonify({"error": "Cannot delete (possibly used in classes)"}), 400)
