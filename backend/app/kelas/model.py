class Kelas:
    def __init__(self, id=None, mahasiswa_id=None, matakuliah_id=None, semester=None):
        self.id = id
        self.mahasiswa_id = mahasiswa_id
        self.matakuliah_id = matakuliah_id
        self.semester = semester

    def to_dict(self):
        return {
            "id": self.id,
            "mahasiswa_id": self.mahasiswa_id,
            "matakuliah_id": self.matakuliah_id,
            "semester": self.semester
        }
