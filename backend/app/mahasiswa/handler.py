from flask import Blueprint, request, jsonify
from .usecase import MahasiswaUsecase
from common.middleware import jwt_required

mahasiswa_bp = Blueprint("mahasiswa", __name__)
usecase = MahasiswaUsecase()

@mahasiswa_bp.get("/")
# @jwt_required
def list_mahasiswa():
    data = usecase.list()
    return jsonify([dict(row) for row in data])

@mahasiswa_bp.get("/<int:id>")
# @jwt_required
def detail_mahasiswa(id):
    row = usecase.detail(id)
    if not row:
        return jsonify({"error": "Mahasiswa not found"}), 404
    return jsonify(dict(row))

@mahasiswa_bp.post("/")
@jwt_required
def create_mahasiswa():
    data = request.get_json()
    if not data:
        return jsonify({"error": "Invalid body"}), 400
        
    nim = data.get("nim")
    nama = data.get("nama")
    jurusan = data.get("jurusan") # Optional? DB says No. Handled below.
    
    if not nim or not nama or not jurusan:
         return jsonify({"error": "nim, nama, and jurusan are required"}), 400

    usecase.create(nim, nama, jurusan)
    return jsonify({"message": "Mahasiswa created"}), 201

@mahasiswa_bp.put("/<int:id>")
@jwt_required
def update_mahasiswa(id):
    data = request.get_json()
    if not data:
        return jsonify({"error": "Invalid body"}), 400

    nim = data.get("nim")
    nama = data.get("nama")
    jurusan = data.get("jurusan")
    
    if not nim or not nama:
        return jsonify({"error": "nim and nama are required"}), 400

    usecase.update(id, nim, nama, jurusan)
    return jsonify({"message": "Mahasiswa updated"})

@mahasiswa_bp.delete("/<int:id>")
@jwt_required
def delete_mahasiswa(id):
    try:
        usecase.delete(id)
        return jsonify({"message": "Mahasiswa deleted"})
    except Exception as e:
        # print(f"Error deleting mahasiswa: {e}")
        return jsonify({"error": "Cannot delete (possibly used in classes)"}), 400

