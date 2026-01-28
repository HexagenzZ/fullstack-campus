"use client";

import { useEffect, useState } from "react";
import {
  getMahasiswa,
  createMahasiswa,
  updateMahasiswa,
  deleteMahasiswa,
} from "@/lib/api";
import {
  FiPlus,
  FiSearch,
  FiFilter,
  FiMoreVertical,
  FiChevronLeft,
  FiChevronRight,
  FiDownload,
  FiMoreHorizontal
} from "react-icons/fi";

type Mhs = {
  id: number;
  nim: string;
  nama: string;
  jurusan?: string;
};

export default function MahasiswaPage() {
  const [list, setList] = useState<Mhs[]>([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  // form state for modal/inline (using simple inline for now but styled)
  const [nim, setNim] = useState("");
  const [nama, setNama] = useState("");
  const [jurusan, setJurusan] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [showForm, setShowForm] = useState(false);

  async function load() {
    setLoading(true);
    setErr(null);
    try {
      const res = await getMahasiswa();
      setList(Array.isArray(res) ? res : []);
    } catch (e: any) {
      setErr(e.message || "Failed to fetch");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleCreateOrUpdate(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setBusy(true);
    try {
      if (!nim || !nama) throw new Error("NIM & Nama mandatory");
      if (editingId) {
        await updateMahasiswa(String(editingId), { nim, nama, jurusan });
      } else {
        await createMahasiswa({ nim, nama, jurusan });
      }
      setNim(""); setNama(""); setJurusan("");
      setEditingId(null);
      setShowForm(false);
      await load();
    } catch (e: any) {
      setErr(e.message || "Operation failed.");
    } finally {
      setBusy(false);
    }
  }

  function startEdit(m: Mhs) {
    setEditingId(m.id);
    setNim(m.nim);
    setNama(m.nama);
    setJurusan(m.jurusan || "");
    setShowForm(true);
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this student?")) return;
    setBusy(true);
    try {
      await deleteMahasiswa(String(id));
      await load();
    } catch (e: any) {
      setErr(e.message || "Delete failed");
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
          <h1 className="text-3xl font-extrabold text-[#111827]">Mahasiswa</h1>
          <p className="text-gray-500 mt-1">Manage student records and information.</p>
        </div>
        <div className="flex gap-3">
          <button
            className="btn-primary-v2 px-8 py-3 shadow-lg shadow-blue-500/20"
            onClick={() => setShowForm(!showForm)}
          >
            <FiPlus size={18} />
            <span>Add Student</span>
          </button>
        </div>
      </div>

      {showForm && (
        <div
          className="bg-white p-8 rounded-[32px] shadow-xl shadow-gray-200/50 border border-gray-100 max-w-3xl animate-in fade-in slide-in-from-top-6 duration-500"
          style={{ marginBottom: '4px' }}
        >
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-black text-gray-900 tracking-tight">{editingId ? "Edit Student Profile" : "Create New Student"}</h2>
            <div className="h-1 w-12 bg-blue-500 rounded-full"></div>
          </div>
          <form onSubmit={handleCreateOrUpdate} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Student ID (NIM)</label>
              <input
                placeholder="e.g. 23260001"
                className="v2-form-input"
                value={nim}
                onChange={(e) => setNim(e.target.value)}
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Full Name</label>
              <input
                placeholder="e.g. John Doe"
                className="v2-form-input"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Major / Curriculum</label>
              <input
                placeholder="e.g. Computer Science"
                className="v2-form-input"
                value={jurusan}
                onChange={(e) => setJurusan(e.target.value)}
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
                onClick={() => { setShowForm(false); setEditingId(null); }}
                className="btn-discard-v2"
              >
                Discard
              </button>
              <button
                type="submit"
                disabled={busy}
                className="btn-register-v2"
              >
                {busy ? "Processing..." : editingId ? "Update Student" : "Register Student"}
              </button>
            </div>
          </form>
        </div>
      )}

      {err && (
        <div className="p-4 mb-6 text-red-700 bg-red-50 rounded-xl border border-red-100 font-medium italic">
          {err}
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
                <th className="w-16"><input type="checkbox" className="rounded border-gray-300" /></th>
                <th>Student Information</th>
                <th>NIM</th>
                <th>Date Added</th>
                <th className="text-right pr-8">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={5} className="text-center py-24 text-gray-400 font-medium italic">Syncing records...</td></tr>
              ) : list.length === 0 ? (
                <tr><td colSpan={5} className="text-center py-24 text-gray-400 font-medium italic">No students registered yet.</td></tr>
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
                          {m.nama.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="font-black text-[#1e293b] text-base tracking-tight leading-none mb-3">{m.nama}</div>
                          <div className="text-[10px] text-blue-500 font-black uppercase tracking-[0.2em]">{m.jurusan || "General Studies"}</div>
                        </div>
                      </div>
                    </td>
                    <td><span className="font-mono text-gray-400 font-extrabold bg-gray-50 px-2.5 py-1 rounded-lg border border-gray-100">{m.nim}</span></td>
                    <td><span className="text-gray-400 font-bold text-xs uppercase tracking-wider">May 12, 2024</span></td>
                    <td className="text-right pr-6">
                      <div className="flex justify-end gap-3">
                        <button onClick={() => startEdit(m)} className="text-action-btn text-action-edit">
                          Edit
                        </button>
                        <button onClick={() => handleDelete(m.id)} className="text-action-btn text-action-delete">
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-gray-100 bg-gray-50/50 flex justify-between items-center text-xs font-bold text-gray-500 mt-0">
          <div className="flex items-center gap-4">
            <span>Displaying 20 out of {list.length}</span>
          </div>
          <div className="flex items-center gap-4">
            <FiChevronLeft className="cursor-pointer hover:text-gray-900" />
            <div className="flex gap-2">
              <span className="text-blue-600">1</span>
              <span>2</span>
              <span>3</span>
              <span>...</span>
              <span>20</span>
            </div>
            <FiChevronRight className="cursor-pointer hover:text-gray-900" />
          </div>
        </div>
      </div>
    </div>
  );
}
