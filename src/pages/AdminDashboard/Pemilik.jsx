import React, { useEffect, useMemo, useState } from "react";
import { pemilikAPI } from "../../services/api";

const emptyForm = {
  user_id: "",
  nik: "",
  nama_lengkap: "",
  tempat_lahir: "",
  tanggal_lahir: "",
  jenis_kelamin: "L",
  alamat: "",
  rt: "",
  rw: "",
  kelurahan: "",
  kecamatan: "",
  kabupaten: "",
  provinsi: "",
  agama: "",
  status_perkawinan: "Belum Menikah",
  pekerjaan: "",
  no_telepon: "",
  email: "",
};

export default function Pemilik() {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Fetch data from API
  useEffect(() => {
    fetchPemilik();
  }, [page]);

  const fetchPemilik = async () => {
    try {
      setLoading(true);
      const response = await pemilikAPI.getAll({ page, limit: 10 });
      setItems(response.data.data);
      setTotalPages(response.data.pagination?.pages || 1);
    } catch (error) {
      console.error("Error fetching pemilik:", error);
      alert("Gagal memuat data pemilik");
    } finally {
      setLoading(false);
    }
  };

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return items.filter(
      (it) =>
        String(it.id).includes(q) ||
        (it.nik || "").toLowerCase().includes(q) ||
        (it.nama_lengkap || "").toLowerCase().includes(q) ||
        (it.kecamatan || "").toLowerCase().includes(q) ||
        (it.kabupaten || "").toLowerCase().includes(q) ||
        (it.provinsi || "").toLowerCase().includes(q)
    );
  }, [items, query]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const validate = () => {
    const req = [
      "nik",
      "nama_lengkap",
      "tempat_lahir",
      "tanggal_lahir",
      "jenis_kelamin",
      "alamat",
      "rt",
      "rw",
      "kelurahan",
      "kecamatan",
      "kabupaten",
      "provinsi",
      "agama",
      "status_perkawinan",
      "pekerjaan",
      "no_telepon",
    ];
    const errs = {};
    req.forEach((k) => {
      if (!String(form[k]).trim()) errs[k] = "Wajib diisi";
    });
    if (form.nik && !/^\d{8,20}$/.test(form.nik)) errs.nik = "Format NIK tidak valid";
    if (form.email && !/.+@.+\..+/.test(form.email)) errs.email = "Format email tidak valid";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const openCreate = () => {
    setEditId(null);
    setForm(emptyForm);
    setErrors({});
    setModalOpen(true);
  };

  const openEdit = (id) => {
    const it = items.find((x) => x.id === id);
    if (!it) return;
    const { created_at, updated_at, id: _id, ...rest } = it;
    setEditId(id);
    setForm({ ...emptyForm, ...rest, user_id: rest.user_id ?? "" });
    setErrors({});
    setModalOpen(true);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const normalized = {
      ...form,
      user_id: form.user_id === "" ? null : Number(form.user_id),
    };

    try {
      setLoading(true);
      if (editId == null) {
        // Create new pemilik
        await pemilikAPI.create(normalized);
        alert("Pemilik berhasil ditambahkan");
      } else {
        // Update existing pemilik
        await pemilikAPI.update(editId, normalized);
        alert("Pemilik berhasil diupdate");
      }
      setModalOpen(false);
      fetchPemilik(); // Refresh data
    } catch (error) {
      console.error("Error saving pemilik:", error);
      alert(error.response?.data?.message || "Gagal menyimpan data");
    } finally {
      setLoading(false);
    }
  };

  const onDelete = async (id) => {
    if (!confirm("Hapus pemilik ini?")) return;

    try {
      setLoading(true);
      await pemilikAPI.delete(id);
      alert("Pemilik berhasil dihapus");
      fetchPemilik(); // Refresh data
    } catch (error) {
      console.error("Error deleting pemilik:", error);
      alert(error.response?.data?.message || "Gagal menghapus data");
    } finally {
      setLoading(false);
    }
  };

  // Close modal with Escape
  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [modalOpen]);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Pemilik</h2>
        <div className="flex gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari pemilik (nama/NIK/kecamatan)..."
            className="p-2 border rounded-lg w-72"
          />
          <button onClick={openCreate} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Tambah
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="text-sm" style={{ minWidth: 1200 }}>
          <thead>
            <tr className="bg-gray-50 text-left text-gray-600 border-b">
              <th className="py-2 px-3">ID</th>
              <th className="py-2 px-3">NIK</th>
              <th className="py-2 px-3">Nama</th>
              <th className="py-2 px-3">TTL</th>
              <th className="py-2 px-3">JK</th>
              <th className="py-2 px-3">Alamat</th>
              <th className="py-2 px-3">Kel/ Kec</th>
              <th className="py-2 px-3">Kab/ Prov</th>
              <th className="py-2 px-3">Agama</th>
              <th className="py-2 px-3">Status</th>
              <th className="py-2 px-3">Pekerjaan</th>
              <th className="py-2 px-3">Kontak</th>
              <th className="py-2 px-3 sticky right-0 bg-gray-50">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((it) => (
              <tr key={it.id} className="border-b last:border-none">
                <td className="py-2 px-3">{it.id}</td>
                <td className="py-2 px-3 whitespace-nowrap">{it.nik}</td>
                <td className="py-2 px-3 whitespace-nowrap">{it.nama_lengkap}</td>
                <td className="py-2 px-3 whitespace-nowrap">{it.tempat_lahir}, {it.tanggal_lahir}</td>
                <td className="py-2 px-3">{it.jenis_kelamin}</td>
                <td className="py-2 px-3 whitespace-nowrap">{it.alamat} RT {it.rt}/RW {it.rw}</td>
                <td className="py-2 px-3 whitespace-nowrap">{it.kelurahan} / {it.kecamatan}</td>
                <td className="py-2 px-3 whitespace-nowrap">{it.kabupaten} / {it.provinsi}</td>
                <td className="py-2 px-3">{it.agama}</td>
                <td className="py-2 px-3 whitespace-nowrap">{it.status_perkawinan}</td>
                <td className="py-2 px-3 whitespace-nowrap">{it.pekerjaan}</td>
                <td className="py-2 px-3 whitespace-nowrap">{it.no_telepon}{it.email ? ` / ${it.email}` : ""}</td>
                <td className="py-2 px-3 whitespace-nowrap sticky right-0 bg-white">
                  <button onClick={() => openEdit(it.id)} className="px-3 py-1 text-blue-600 hover:underline">Edit</button>
                  <button onClick={() => onDelete(it.id)} className="ml-2 px-3 py-1 text-red-600 hover:underline">Hapus</button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={13} className="py-6 text-center text-gray-500">Tidak ada data</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div
          className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-white rounded-xl w-full max-w-4xl shadow-lg flex flex-col max-h-[85vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b flex items-center justify-between sticky top-0 bg-white z-10">
              <h3 className="text-lg font-semibold">{editId == null ? "Tambah Pemilik" : "Ubah Pemilik"}</h3>
              <button onClick={() => setModalOpen(false)} className="text-gray-500 hover:text-gray-800">✕</button>
            </div>
            <form onSubmit={onSubmit} className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm overflow-y-auto">
              <label className="block">
                <span className="text-gray-600">User ID (opsional)</span>
                <input name="user_id" value={form.user_id} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
              </label>
              <label className="block md:col-span-2">
                <span className="text-gray-600">NIK</span>
                <input name="nik" value={form.nik} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
                {errors.nik && <span className="text-xs text-red-600">{errors.nik}</span>}
              </label>
              <label className="block">
                <span className="text-gray-600">Nama Lengkap</span>
                <input name="nama_lengkap" value={form.nama_lengkap} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
                {errors.nama_lengkap && <span className="text-xs text-red-600">{errors.nama_lengkap}</span>}
              </label>
              <label className="block">
                <span className="text-gray-600">Tempat Lahir</span>
                <input name="tempat_lahir" value={form.tempat_lahir} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
                {errors.tempat_lahir && <span className="text-xs text-red-600">{errors.tempat_lahir}</span>}
              </label>
              <label className="block">
                <span className="text-gray-600">Tanggal Lahir</span>
                <input type="date" name="tanggal_lahir" value={form.tanggal_lahir} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
                {errors.tanggal_lahir && <span className="text-xs text-red-600">{errors.tanggal_lahir}</span>}
              </label>
              <label className="block">
                <span className="text-gray-600">Jenis Kelamin</span>
                <select name="jenis_kelamin" value={form.jenis_kelamin} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg">
                  <option value="L">L</option>
                  <option value="P">P</option>
                </select>
              </label>
              <label className="block md:col-span-3">
                <span className="text-gray-600">Alamat</span>
                <input name="alamat" value={form.alamat} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
                {errors.alamat && <span className="text-xs text-red-600">{errors.alamat}</span>}
              </label>
              <label className="block">
                <span className="text-gray-600">RT</span>
                <input name="rt" value={form.rt} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
                {errors.rt && <span className="text-xs text-red-600">{errors.rt}</span>}
              </label>
              <label className="block">
                <span className="text-gray-600">RW</span>
                <input name="rw" value={form.rw} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
                {errors.rw && <span className="text-xs text-red-600">{errors.rw}</span>}
              </label>
              <label className="block">
                <span className="text-gray-600">Kelurahan</span>
                <input name="kelurahan" value={form.kelurahan} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
                {errors.kelurahan && <span className="text-xs text-red-600">{errors.kelurahan}</span>}
              </label>
              <label className="block">
                <span className="text-gray-600">Kecamatan</span>
                <input name="kecamatan" value={form.kecamatan} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
                {errors.kecamatan && <span className="text-xs text-red-600">{errors.kecamatan}</span>}
              </label>
              <label className="block">
                <span className="text-gray-600">Kabupaten</span>
                <input name="kabupaten" value={form.kabupaten} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
                {errors.kabupaten && <span className="text-xs text-red-600">{errors.kabupaten}</span>}
              </label>
              <label className="block">
                <span className="text-gray-600">Provinsi</span>
                <input name="provinsi" value={form.provinsi} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
                {errors.provinsi && <span className="text-xs text-red-600">{errors.provinsi}</span>}
              </label>
              <label className="block">
                <span className="text-gray-600">Agama</span>
                <input name="agama" value={form.agama} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
                {errors.agama && <span className="text-xs text-red-600">{errors.agama}</span>}
              </label>
              <label className="block md:col-span-2">
                <span className="text-gray-600">Status Perkawinan</span>
                <select name="status_perkawinan" value={form.status_perkawinan} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg">
                  <option>Belum Menikah</option>
                  <option>Menikah</option>
                  <option>Cerai Hidup</option>
                  <option>Cerai Mati</option>
                </select>
              </label>
              <label className="block">
                <span className="text-gray-600">Pekerjaan</span>
                <input name="pekerjaan" value={form.pekerjaan} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
                {errors.pekerjaan && <span className="text-xs text-red-600">{errors.pekerjaan}</span>}
              </label>
              <label className="block">
                <span className="text-gray-600">No. Telepon</span>
                <input name="no_telepon" value={form.no_telepon} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
                {errors.no_telepon && <span className="text-xs text-red-600">{errors.no_telepon}</span>}
              </label>
              <label className="block md:col-span-2">
                <span className="text-gray-600">Email (opsional)</span>
                <input name="email" value={form.email} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
                {errors.email && <span className="text-xs text-red-600">{errors.email}</span>}
              </label>
              <div className="md:col-span-3 flex justify-end gap-2 pt-2 sticky bottom-0 bg-white py-3">
                <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-lg border">Batal</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

