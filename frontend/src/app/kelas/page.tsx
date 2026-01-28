"use client";

import { useEffect, useState } from "react";
import { getKelas, createKelas, deleteKelas } from "@/lib/api";
import {
  FiPlus,
  FiSearch,
  FiFilter,
  FiMoreVertical,
  FiChevronLeft,
  FiChevronRight,
  FiLayers,
  FiDownload,
  FiMoreHorizontal,
  FiCalendar
} from "react-icons/fi";

type Kelas = {
  id?: number;
  mahasiswa_id: number;
  matakuliah_id: number;
  semester: string;
};

export default function KelasPage() {
  const [list, setList] = useState<Kelas[]>([]);
  const [mahasiswaId, setMahasiswaId] = useState("");
  const [matakuliahId, setMatakuliahId] = useState("");
  const [semester, setSemester] = useState("");
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [showForm, setShowForm] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const data = await getKelas();
      setList(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await createKelas({
        mahasiswa_id: Number(mahasiswaId),
        matakuliah_id: Number(matakuliahId),
        semester,
      });
      setMahasiswaId("");
      setMatakuliahId("");
      setSemester("");
      setShowForm(false);
      await load();
    } catch (e) {
      console.error(e);
    } finally {
      setBusy(false);
    }
  }

  const avatars = [
    { bg: "#6366f1" }, { bg: "#ec4899" }, { bg: "#f59e0b" }, { bg: "#10b981" }, { bg: "#3b82f6" },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="text-3xl font-extrabold text-[#111827]">Kelas (Enrollment)</h1>
          <p className="text-gray-500 mt-1">Manage student enrollments and course assignments.</p>
        </div>
        <div className="flex gap-3">
          <button
            className="btn-primary-v2"
            onClick={() => { setShowForm(!showForm); if (showForm) { setMahasiswaId(""); setMatakuliahId(""); setSemester(""); } }}
          >
            <FiPlus size={18} />
            <span>New Enrollment</span>
          </button>
        </div>
      </div>

      {showForm && (
        <div
          className="bg-white p-8 rounded-[32px] shadow-xl shadow-gray-200/50 border border-gray-100 max-w-3xl animate-in fade-in slide-in-from-top-6 duration-500"
          style={{ marginBottom: '24px' }}
        >
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-black text-gray-900 tracking-tight">New Class Enrollment</h2>
            <div className="h-1 w-12 bg-blue-500 rounded-full"></div>
          </div>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Mahasiswa ID</label>
              <input
                placeholder="MAHASISWA ID"
                className="v2-form-input"
                value={mahasiswaId}
                onChange={(e) => setMahasiswaId(e.target.value)}
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Matakuliah ID</label>
              <input
                placeholder="MATAKULIAH ID"
                className="v2-form-input"
                value={matakuliahId}
                onChange={(e) => setMatakuliahId(e.target.value)}
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Semester</label>
              <input
                placeholder="SEMESTER (e.g. 2024.1)"
                className="v2-form-input"
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                required
              />
            </div>

            <div
              className="md:col-span-3 flex justify-end items-center"
              style={{
                marginTop: '4px',
                paddingTop: '4px',
                paddingBottom: '4px',
                borderTop: '1px solid #f1f5f9',
                gap: '24px'
              }}
            >
              <button
                type="button"
                onClick={() => { setShowForm(false); setMahasiswaId(""); setMatakuliahId(""); setSemester(""); }}
                className="btn-discard-v2"
              >
                Discard
              </button>
              <button
                type="submit"
                disabled={busy}
                className="btn-register-v2"
              >
                {busy ? "Enrolling..." : "Complete Enrollment"}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="card-table-wrapper">
        <div className="table-toolbar">
          <div className="flex items-center gap-6">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest border-r border-gray-200 pr-6 mr-2">Recent Records</h3>
          </div>
          <div className="flex-1"></div>
          <div className="relative">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input type="text" placeholder="Quick search..." className="search-input-v2 pl-11" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="v2-table">
            <thead>
              <tr>
                <th><input type="checkbox" className="rounded border-gray-300" /></th>
                <th>Enrollment</th>
                <th>Student ID</th>
                <th>Subject ID</th>
                <th>Semester</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={6} className="text-center py-12 text-gray-400 font-medium italic">Loading classes...</td></tr>
              ) : list.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-12 text-gray-400 font-medium italic">No enrollments found.</td></tr>
              ) : (
                list.map((m, i) => (
                  <tr key={m.id}>
                    <td><input type="checkbox" className="rounded border-gray-300 pointer-events-none opacity-50" /></td>
                    <td>
                      <div className="student-info-cell py-2">
                        <div
                          className="avatar-initial w-12 h-12 text-base shadow-sm ring-4 ring-gray-50"
                          style={{ backgroundColor: avatars[i % avatars.length].bg }}
                        >
                          <FiLayers size={18} />
                        </div>
                        <div>
                          <div className="font-black text-[#1e293b] text-base tracking-tight leading-none mb-1.5">Enroll-#{m.id}</div>
                          <div className="text-[10px] text-blue-500 font-black uppercase tracking-[0.2em]">Semester {m.semester}</div>
                        </div>
                      </div>
                    </td>
                    <td><span className="font-bold text-blue-600">MHS-{m.mahasiswa_id}</span></td>
                    <td><span className="font-bold text-emerald-600">SUB-{m.matakuliah_id}</span></td>
                    <td>
                      <div className="flex items-center gap-2 text-gray-700 font-bold uppercase tracking-wider text-[11px]">
                        <FiCalendar className="text-gray-400" />
                        {m.semester}
                      </div>
                    </td>
                    <td className="text-right">
                      <button onClick={() => deleteKelas(String(m.id)).then(load)} className="text-action-btn text-action-delete">
                        DELETE
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
