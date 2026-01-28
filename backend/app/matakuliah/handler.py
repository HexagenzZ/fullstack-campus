from flask import Blueprint, request
from .usecase import MatakuliahUsecase
from common.middleware import jwt_required

matakuliah_bp = Blueprint("matakuliah", __name__, url_prefix="/matakuliah")
usecase = MatakuliahUsecase()

@matakuliah_bp.get("/")
# @jwt_required
def get_all():
    return usecase.get_all()

@matakuliah_bp.get("/<int:id>")
# @jwt_required
def get_by_id(id):
    return usecase.get_by_id(id)

@matakuliah_bp.post("/")
@jwt_required
def create():
    data = request.get_json()
    return usecase.create(data)

@matakuliah_bp.put("/<int:id>")
@jwt_required
def update(id):
    data = request.get_json()
    return usecase.update(id, data)

@matakuliah_bp.delete("/<int:id>")
@jwt_required
def delete(id):
    return usecase.delete(id)

