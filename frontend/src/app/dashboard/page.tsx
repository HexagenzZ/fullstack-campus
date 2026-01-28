"use client";

import { useEffect, useState } from "react";
import { getMahasiswa } from "@/lib/api";
import { removeToken } from "@/utils/auth";
import Link from "next/link";
import { FiPlus, FiFilter, FiMoreVertical, FiTrendingUp, FiUsers, FiBookOpen } from "react-icons/fi";

export default function DashboardPage() {
  const [data, setData] = useState<any[]>([]);
  const [stats, setStats] = useState({ totalMahasiswa: 0, activeClasses: 5, totalSks: 124 });
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setErr(null);
      try {
        const res = await getMahasiswa();
        if (Array.isArray(res)) {
          setData(res);
          setStats(s => ({ ...s, totalMahasiswa: res.length }));
        }
      } catch (e: any) {
        if (e.message?.includes("unauthorized") || e.message?.includes("401")) {
          removeToken();
          window.location.href = "/login";
          return;
        }
        setErr(e.message || "Failed to fetch data");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const avatars = [
    { bg: "#6366f1" }, // Indigo
    { bg: "#ec4899" }, // Pink
    { bg: "#f59e0b" }, // Amber
    { bg: "#10b981" }, // Emerald
    { bg: "#3b82f6" }, // Blue
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="text-3xl font-extrabold text-[#111827]">Dashboard</h1>
          <p className="text-gray-500 mt-1">Overview of your academic activities and statistics.</p>
        </div>
        <div className="flex gap-4">
          <button className="btn-primary-v2 px-8 py-3 shadow-lg shadow-blue-500/20">
            <FiPlus size={20} />
            <span>Add Student</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stats-card">
          <div className="stats-icon-wrapper bg-blue-50 text-blue-600 shadow-inner">
            <FiUsers size={32} />
          </div>
          <div className="stats-info">
            <div className="stats-label">Total Mahasiswa</div>
            <div className="stats-value">{stats.totalMahasiswa}</div>
          </div>
        </div>

        <div className="stats-card">
          <div className="stats-icon-wrapper bg-emerald-50 text-emerald-600 shadow-inner">
            <FiTrendingUp size={32} />
          </div>
          <div className="stats-info">
            <div className="stats-label">Active Classes</div>
            <div className="stats-value">{stats.activeClasses}</div>
          </div>
        </div>

        <div className="stats-card">
          <div className="stats-icon-wrapper bg-orange-50 text-orange-600 shadow-inner">
            <FiBookOpen size={32} />
          </div>
          <div className="stats-info">
            <div className="stats-label">Total SKS</div>
            <div className="stats-value">{stats.totalSks}</div>
          </div>
        </div>
      </div>

      {err && (
        <div className="p-4 mb-6 text-red-700 bg-red-100 rounded-xl border border-red-200 font-medium">
          {err}
        </div>
      )}

      {/* Recent Activity Table */}
      <div className="card-table-wrapper">
        <div className="table-toolbar">
          <h2 className="text-xl font-black text-[#111827]">Recent Students</h2>
          <div className="flex-1"></div>
          <div className="relative">
            <input type="text" placeholder="Search..." className="search-input-v2 px-6 py-3" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="v2-table">
            <thead>
              <tr>
                <th><input type="checkbox" className="rounded border-gray-300" /></th>
                <th>Student</th>
                <th>NIM</th>
                <th>Major</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={5} className="text-center py-20 text-gray-400 font-medium italic">Loading students...</td></tr>
              ) : data.length === 0 ? (
                <tr><td colSpan={5} className="text-center py-20 text-gray-400 font-medium italic">No students found.</td></tr>
              ) : (
                data.slice(0, 8).map((m: any, i) => (
                  <tr key={m.id}>
                    <td><input type="checkbox" className="rounded border-gray-300" /></td>
                    <td>
                      <div className="flex items-center gap-4">
                        <div
                          className="avatar-initial w-10 h-10 text-sm"
                          style={{ backgroundColor: avatars[i % avatars.length].bg }}
                        >
                          {m.nama.charAt(0).toUpperCase()}
                        </div>
                        <span className="font-extrabold text-[#111827] tracking-tight">{m.nama}</span>
                      </div>
                    </td>
                    <td><span className="font-mono text-gray-400 font-bold">{m.nim}</span></td>
                    <td>
                      <span className="px-4 py-1.5 bg-gray-100 rounded-xl text-[11px] font-black text-gray-600 uppercase tracking-wider">
                        {m.jurusan || "General"}
                      </span>
                    </td>
                    <td className="text-right">
                      <button className="icon-button">
                        <FiMoreVertical />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>


        <div className="p-4 border-t border-gray-100 bg-gray-50/50 flex justify-between items-center text-xs font-bold text-gray-500 uppercase tracking-widest">
          <span>Displaying {Math.min(data.length, 8)} of {data.length}</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-gray-200 rounded hover:bg-white transition-colors">Prev</button>
            <button className="px-3 py-1 border border-gray-200 rounded hover:bg-white transition-colors">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
