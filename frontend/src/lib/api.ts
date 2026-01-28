import { getToken } from "@/utils/auth";

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

/**
 * Public fetch (no auth) — untuk GET yang tidak butuh JWT
 */
async function publicFetch(endpoint: string, method = "GET", body?: object) {
  let res: Response;
  try {
    res = await fetch(`${API_URL}${endpoint}`, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (err: any) {
    throw new Error("NETWORK_ERROR: " + (err.message || String(err)));
  }

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const msg = (data && (data.error || data.message)) || `HTTP ${res.status}`;
    throw new Error(`API_ERROR: ${msg}`);
  }
  return data;
}

/**
 * Authenticated fetch (POST/PUT/DELETE)
 */
async function authenticatedFetch(
  endpoint: string,
  method = "GET",
  body?: object,
) {
  const token = getToken();
  if (!token) throw new Error("NO_TOKEN");

  let res: Response;
  try {
    res = await fetch(`${API_URL}${endpoint}`, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (err: any) {
    throw new Error("NETWORK_ERROR: " + (err.message || String(err)));
  }

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const msg = (data && (data.error || data.message)) || `HTTP ${res.status}`;
    throw new Error(`API_ERROR: ${msg}`);
  }
  return data;
}

/* ---------- AUTH (sudah ada) ---------- */
export async function register(email: string, password: string) {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok)
    throw new Error(data?.error || data?.message || `HTTP ${res.status}`);
  return data;
}

export async function login(email: string, password: string) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok)
    throw new Error(data?.error || data?.message || `HTTP ${res.status}`);
  return data;
}

export async function verifyOtp(email: string, otp: string) {
  const res = await fetch(`${API_URL}/auth/verify-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, otp }),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok)
    throw new Error(data?.error || data?.message || `HTTP ${res.status}`);
  return data;
}

/* ---------- MAHASISWA CRUD ---------- */
/** GET list — public if backend allows (no token) */
export async function getMahasiswa() {
  return publicFetch("/mahasiswa/"); // note trailing slash
}

// Mahasiswa
export async function getMahasiswaByIdPublic(id: string) {
  return publicFetch(`/mahasiswa/${id}`);
}

export async function createMahasiswa(data: {
  nim: string;
  nama: string;
  jurusan?: string;
}) {
  return authenticatedFetch("/mahasiswa/", "POST", data);
}

export async function updateMahasiswa(
  id: string,
  data: { nim: string; nama: string; jurusan?: string },
) {
  return authenticatedFetch(`/mahasiswa/${id}`, "PUT", data);
}

export async function deleteMahasiswa(id: string) {
  return authenticatedFetch(`/mahasiswa/${id}`, "DELETE");
}

// Matakuliah
export async function getMatakuliah() {
  return publicFetch("/matakuliah/");
}

export async function getMatakuliahById(id: string) {
  const res = await fetch(`${API_URL}/matakuliah/${id}`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });
  const data = await res.json().catch(() => null);
  if (!res.ok)
    throw new Error(data?.error || data?.message || `HTTP ${res.status}`);
  return data;
}

export async function createMatakuliah(data: {
  nama_matakuliah: string;
  sks?: number;
}) {
  return authenticatedFetch("/matakuliah/", "POST", data);
}

export async function updateMatakuliah(
  id: string,
  data: { nama_matakuliah: string; sks?: number },
) {
  return authenticatedFetch(`/matakuliah/${id}`, "PUT", data);
}

export async function deleteMatakuliah(id: string) {
  return authenticatedFetch(`/matakuliah/${id}`, "DELETE");
}

// Kelas
export async function getKelas() {
  const res = await fetch(`${API_URL}/kelas/`);
  return res.json();
}

export async function createKelas(data: {
  mahasiswa_id: number;
  matakuliah_id: number;
  semester: string;
}) {
  return authenticatedFetch("/kelas/", "POST", data);
}

export async function updateKelas(
  id: string,
  data: {
    mahasiswa_id: number;
    matakuliah_id: number;
    semester: string;
  },
) {
  return authenticatedFetch(`/kelas/${id}`, "PUT", data);
}

export async function deleteKelas(id: string) {
  return authenticatedFetch(`/kelas/${id}`, "DELETE");
}
