"use client";

import { useEffect, useState } from "react";
import {
  getMatakuliah,
  createMatakuliah,
  updateMatakuliah,
  deleteMatakuliah,
} from "@/lib/api";
import {
  FiPlus,
  FiSearch,
  FiFilter,
  FiMoreVertical,
  FiChevronLeft,
  FiChevronRight,
  FiBook,
  FiDownload,
  FiMoreHorizontal
} from "react-icons/fi";

type Matkul = {
  id: number;
  kode: string;
  nama_matakuliah: string;
  sks: number;
};

export default function MatakuliahPage() {
  const [list, setList] = useState<Matkul[]>([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  // form state
  const [kode, setKode] = useState("");
  const [nama, setNama] = useState("");
  const [sks, setSks] = useState<number | "">("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [showForm, setShowForm] = useState(false);

  async function load() {
    setLoading(true);
    setErr(null);
    try {
      const res = await getMatakuliah();
      setList(Array.isArray(res) ? res : []);
    } catch (e: any) {
      setErr(e.message || "Gagal mengambil data");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setBusy(true);

    try {
      if (!kode || !nama || sks === "") throw new Error("All fields mandatory");
      const payload = { kode, nama_matakuliah: nama, sks: Number(sks) };

      if (editingId) {
        await updateMatakuliah(String(editingId), payload);
      } else {
        await createMatakuliah(payload);
      }
      resetForm();
      setShowForm(false);
      await load();
    } catch (e: any) {
      setErr(e.message || "Operation failed");
    } finally {
      setBusy(false);
    }
  }

  function startEdit(m: Matkul) {
    setEditingId(m.id);
    setKode(m.kode);
    setNama(m.nama_matakuliah);
    setSks(m.sks);
    setShowForm(true);
  }

  function resetForm() {
    setEditingId(null);
    setKode("");
    setNama("");
    setSks("");
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this subject?")) return;
    setBusy(true);
    try {
      await deleteMatakuliah(String(id));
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
          <h1 className="text-3xl font-extrabold text-[#111827]">Matakuliah</h1>
          <p className="text-gray-500 mt-1">Manage curriculum and course subjects.</p>
        </div>
        <div className="flex gap-3">
          <button
            className="btn-primary-v2"
            onClick={() => { setShowForm(!showForm); if (showForm) resetForm(); }}
          >
            <FiPlus size={18} />
            <span>Add Matakuliah</span>
          </button>
        </div>
      </div>

      {showForm && (
        <div
          className="bg-white p-8 rounded-[32px] shadow-xl shadow-gray-200/50 border border-gray-100 max-w-3xl animate-in fade-in slide-in-from-top-6 duration-500"
          style={{ marginBottom: '24px' }}
        >
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-black text-gray-900 tracking-tight">{editingId ? "Edit Subject Profile" : "Create New Subject"}</h2>
            <div className="h-1 w-12 bg-blue-500 rounded-full"></div>
          </div>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Kode Matakuliah</label>
              <input
                placeholder="KODE"
                className="v2-form-input"
                value={kode}
                onChange={(e) => setKode(e.target.value)}
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Subject Name</label>
              <input
                placeholder="SUBJECT NAME"
                className="v2-form-input"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">SKS (Credits)</label>
              <input
                placeholder="SKS (CREDITS)"
                type="number"
                className="v2-form-input"
                value={sks}
                onChange={(e) => setSks(e.target.value === "" ? "" : Number(e.target.value))}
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
                onClick={() => { setShowForm(false); resetForm(); }}
                className="btn-discard-v2"
              >
                Discard
              </button>
              <button
                type="submit"
                disabled={busy}
                className="btn-register-v2"
              >
                {busy ? "Processing..." : editingId ? "Update Subject" : "Create Subject"}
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
                <th><input type="checkbox" className="rounded border-gray-300" /></th>
                <th>Subject</th>
                <th>Code</th>
                <th>Credits (SKS)</th>
                <th>Category</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={6} className="text-center py-12 text-gray-400 font-medium italic">Loading subjects...</td></tr>
              ) : list.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-12 text-gray-400 font-medium italic">No subjects found.</td></tr>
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
                          <FiBook size={18} />
                        </div>
                        <div>
                          <div className="font-black text-[#1e293b] text-base tracking-tight leading-none mb-1.5">{m.nama_matakuliah}</div>
                          <div className="text-[10px] text-blue-500 font-black uppercase tracking-[0.2em]">Core Subject</div>
                        </div>
                      </div>
                    </td>
                    <td><span className="font-mono text-gray-500 font-bold">{m.kode}</span></td>
                    <td><span className="text-gray-900 font-black">{m.sks}</span> <span className="text-[10px] text-gray-400 font-bold uppercase">SKS</span></td>
                    <td>
                      <span className="px-3 py-1 bg-blue-50 rounded-full text-[10px] font-black text-blue-600 uppercase tracking-widest">
                        Core Subject
                      </span>
                    </td>
                    <td className="text-right">
                      <div className="flex justify-end gap-3">
                        <button onClick={() => startEdit(m)} className="text-action-btn text-action-edit">
                          EDIT
                        </button>
                        <button onClick={() => handleDelete(m.id)} className="text-action-btn text-action-delete">
                          DELETE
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
            <span>Displaying Subjects 1-10 of {list.length}</span>
          </div>
          <div className="flex items-center gap-4">
            <FiChevronLeft className="cursor-pointer hover:text-gray-900" />
            <div className="flex gap-2">
              <span className="text-blue-600">1</span>
              <span>2</span>
              <span>3</span>
            </div>
            <FiChevronRight className="cursor-pointer hover:text-gray-900" />
          </div>
        </div>
      </div>
    </div>
  );
}
