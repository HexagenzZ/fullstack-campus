from .model import Mahasiswa
from .repo import MahasiswaRepo

class MahasiswaUsecase:
    def __init__(self):
        self.repo = MahasiswaRepo()

    def list(self):
        return self.repo.get_all()

    def detail(self, id):
        return self.repo.get_by_id(id)

    def create(self, nim, nama, jurusan):
        mhs = Mahasiswa(None, nim, nama, jurusan)
        self.repo.create(mhs)

    def update(self, id, nim, nama, jurusan):
        mhs = Mahasiswa(id, nim, nama, jurusan)
        self.repo.update(id, mhs)

    def delete(self, id):
        self.repo.delete(id)

