from flask import Blueprint, request
from .usecase import KelasUsecase
from common.middleware import jwt_required

kelas_bp = Blueprint("kelas", __name__, url_prefix="/kelas")
usecase = KelasUsecase()

@kelas_bp.get("/")
# @jwt_required
def get_all():
    return usecase.get_all()

@kelas_bp.get("/<int:id>")
# @jwt_required
def get_by_id(id):
    return usecase.get_by_id(id)

@kelas_bp.post("/")
@jwt_required
def create():
    data = request.get_json()
    return usecase.create(data)

@kelas_bp.put("/<int:id>")
@jwt_required
def update(id):
    data = request.get_json()
    return usecase.update(id, data)

@kelas_bp.delete("/<int:id>")
@jwt_required
def delete(id):
    return usecase.delete(id)

