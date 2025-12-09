import React, { useEffect, useMemo, useState } from "react";
import { pengajuanAPI } from "../../services/api";

const emptyForm = {
  pemilik_id: "",
  no_pengajuan: "",
  tanggal_pengajuan: "",
  status: "draft",
  keterangan: "",
  lokasi_tanah: "",
  luas_tanah: "",
  batas_utara: "",
  batas_timur: "",
  batas_selatan: "",
  batas_barat: "",
  status_tanah: "HM",
  no_sertifikat: "",
  tanggal_terbit_sertifikat: "",
};

export default function PengajuanSKHM() {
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
    fetchPengajuan();
  }, [page]);

  const fetchPengajuan = async () => {
    try {
      setLoading(true);
      const response = await pengajuanAPI.getAll({ page, limit: 10 });
      setItems(response.data.data || []);
      setTotalPages(response.data.pagination?.pages || 1);
    } catch (error) {
      console.error("Error fetching pengajuan:", error);
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return items.filter(
      (it) =>
        (it.no_pengajuan || "").toLowerCase().includes(q) ||
        (it.status || "").toLowerCase().includes(q) ||
        (it.lokasi_tanah || "").toLowerCase().includes(q) ||
        String(it.pemilik_id).includes(q)
    );
  }, [items, query]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const validate = () => {
    const req = [
      "pemilik_id",
      "no_pengajuan",
      "tanggal_pengajuan",
      "lokasi_tanah",
      "luas_tanah",
      "batas_utara",
      "batas_timur",
      "batas_selatan",
      "batas_barat",
      "status_tanah",
    ];
    const errs = {};
    req.forEach((k) => {
      if (!String(form[k]).trim()) errs[k] = "Wajib diisi";
    });
    if (form.luas_tanah && isNaN(Number(form.luas_tanah))) errs.luas_tanah = "Harus angka";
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
    const { id: _id, created_at, updated_at, ...rest } = it;
    setEditId(id);
    setForm({ ...emptyForm, ...rest });
    setErrors({});
    setModalOpen(true);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const normalized = {
      ...form,
      pemilik_id: Number(form.pemilik_id),
      luas_tanah: Number(form.luas_tanah),
    };

    try {
      setLoading(true);
      if (editId == null) {
        await pengajuanAPI.create(normalized);
        alert("Pengajuan berhasil ditambahkan");
      } else {
        await pengajuanAPI.updateStatus(editId, normalized.status, normalized.keterangan);
        alert("Pengajuan berhasil diupdate");
      }
      setModalOpen(false);
      fetchPengajuan();
    } catch (error) {
      console.error("Error saving pengajuan:", error);
      alert(error.response?.data?.message || "Gagal menyimpan data");
    } finally {
      setLoading(false);
    }
  };

  const onDelete = async (id) => {
    if (!confirm("Hapus pengajuan ini?")) return;

    try {
      setLoading(true);
      await pengajuanAPI.delete(id);
      alert("Pengajuan berhasil dihapus");
      fetchPengajuan();
    } catch (error) {
      console.error("Error deleting pengajuan:", error);
      alert(error.response?.data?.message || "Gagal menghapus data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e) => e.key === "Escape" && setModalOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [modalOpen]);

  if (loading && items.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Memuat data...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Pengajuan SKHM</h2>
        <div className="flex gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari (no/status/lokasi)..."
            className="p-2 border rounded-lg w-72"
          />
          <button onClick={openCreate} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Tambah</button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="text-sm w-full">
          <thead>
            <tr className="bg-gray-50 text-left text-gray-600 border-b">
              <th className="py-2 px-3">ID</th>
              <th className="py-2 px-3">Pemilik</th>
              <th className="py-2 px-3">No. Pengajuan</th>
              <th className="py-2 px-3">Tanggal</th>
              <th className="py-2 px-3">Status</th>
              <th className="py-2 px-3">Lokasi</th>
              <th className="py-2 px-3">Luas (m²)</th>
              <th className="py-2 px-3">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((it) => (
              <tr key={it.id} className="border-b last:border-none hover:bg-gray-50">
                <td className="py-2 px-3">{it.id}</td>
                <td className="py-2 px-3">{it.pemilik_id}</td>
                <td className="py-2 px-3 whitespace-nowrap font-mono">{it.no_pengajuan}</td>
                <td className="py-2 px-3 whitespace-nowrap">{it.tanggal_pengajuan}</td>
                <td className="py-2 px-3 whitespace-nowrap">
                  <span className={`px-2 py-1 rounded text-xs ${it.status === "disetujui" ? "bg-blue-100 text-blue-700" :
                      it.status === "selesai" ? "bg-green-100 text-green-700" :
                        it.status === "ditolak" ? "bg-red-100 text-red-700" :
                          it.status === "revisi" ? "bg-yellow-100 text-yellow-700" :
                            "bg-gray-100 text-gray-700"
                    }`}>{it.status}</span>
                </td>
                <td className="py-2 px-3">{it.lokasi_tanah}</td>
                <td className="py-2 px-3">{it.luas_tanah}</td>
                <td className="py-2 px-3 whitespace-nowrap">
                  <button onClick={() => openEdit(it.id)} className="px-3 py-1 text-blue-600 hover:underline">Review</button>
                  <button onClick={() => onDelete(it.id)} className="ml-2 px-3 py-1 text-red-600 hover:underline">Hapus</button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} className="py-6 text-center text-gray-500">Tidak ada data</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal Form - Detailed Review Layout */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50" onClick={() => setModalOpen(false)}>
          <div className="bg-gray-50 rounded-xl w-full max-w-7xl shadow-2xl flex flex-col max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="px-6 py-4 bg-white border-b flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-800">
                  {editId == null ? "Tambah Pengajuan SKHM" : `Review Pengajuan: ${form.no_pengajuan || 'SKHM-XXXX-XXX'}`}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  {editId == null ? "Isi formulir pengajuan baru" : "Tinjau kelengkapan berkas sebelum memberikan persetujuan."}
                </p>
              </div>
              <div className="flex gap-2">
                {editId != null && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm("Tolak pengajuan ini?")) {
                          alert("Pengajuan ditolak");
                          setModalOpen(false);
                        }
                      }}
                      className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center gap-2 font-medium"
                    >
                      <span>✕</span> Tolak
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm("Setujui dan terbitkan pengajuan ini?")) {
                          alert("Pengajuan disetujui");
                          setModalOpen(false);
                        }
                      }}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2 font-medium"
                    >
                      <span>✓</span> Setujui & Terbitkan
                    </button>
                  </>
                )}
                <button onClick={() => setModalOpen(false)} className="text-gray-500 hover:text-gray-800 text-2xl px-2">✕</button>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Main Form */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Data Pemohon */}
                  <div className="bg-white rounded-xl p-6 shadow-sm border">
                    <div className="flex items-center gap-2 mb-4 pb-3 border-b">
                      <span className="text-2xl">👤</span>
                      <h4 className="text-lg font-semibold text-gray-800">Data Pemohon</h4>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm text-gray-500">Nama Lengkap</label>
                        {editId ? (
                          <p className="font-semibold text-gray-800 mt-1">Budi Santoso</p>
                        ) : (
                          <input name="pemilik_id" value={form.pemilik_id} onChange={onChange} placeholder="ID Pemilik" className="mt-1 w-full p-2 border rounded-lg text-sm" />
                        )}
                      </div>
                      <div>
                        <label className="text-sm text-gray-500">NIK</label>
                        <p className="font-semibold text-gray-800 mt-1">{editId ? "3201123456780001" : "-"}</p>
                      </div>
                      <div>
                        <label className="text-sm text-gray-500">Email</label>
                        <p className="text-gray-700 mt-1">{editId ? "budi@example.com" : "-"}</p>
                      </div>
                      <div>
                        <label className="text-sm text-gray-500">No. Telepon</label>
                        <p className="text-gray-700 mt-1">{editId ? "081234567890" : "-"}</p>
                      </div>
                    </div>
                  </div>

                  {/* Data Tanah */}
                  <div className="bg-white rounded-xl p-6 shadow-sm border">
                    <div className="flex items-center gap-2 mb-4 pb-3 border-b">
                      <span className="text-2xl">📍</span>
                      <h4 className="text-lg font-semibold text-gray-800">Data Tanah</h4>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="text-sm text-gray-500">Alamat Lokasi</label>
                        {editId ? (
                          <p className="font-semibold text-gray-800 mt-1">Jl. Merdeka No. 45, Desa Sukamaju</p>
                        ) : (
                          <input name="lokasi_tanah" value={form.lokasi_tanah} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" placeholder="Alamat lengkap lokasi tanah" />
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm text-gray-500">Luas Tanah</label>
                          {editId ? (
                            <p className="font-semibold text-gray-800 mt-1">150 m²</p>
                          ) : (
                            <input name="luas_tanah" value={form.luas_tanah} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" placeholder="Luas dalam m²" />
                          )}
                        </div>
                        <div>
                          <label className="text-sm text-gray-500">Penggunaan</label>
                          <p className="font-semibold text-gray-800 mt-1">{editId ? "Perumahan" : "-"}</p>
                        </div>
                      </div>

                      {/* Batas-Batas Tanah */}
                      <div className="bg-gray-50 rounded-lg p-4 border">
                        <h5 className="font-semibold text-gray-700 mb-3">Batas-Batas Tanah</h5>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div className="flex">
                            <span className="text-gray-500 w-20">Utara:</span>
                            {editId ? (
                              <span className="text-gray-800">Jalan Raya</span>
                            ) : (
                              <input name="batas_utara" value={form.batas_utara} onChange={onChange} className="flex-1 px-2 py-1 border rounded" placeholder="Batas utara" />
                            )}
                          </div>
                          <div className="flex">
                            <span className="text-gray-500 w-20">Selatan:</span>
                            {editId ? (
                              <span className="text-gray-800">Rumah Bpk. Asep</span>
                            ) : (
                              <input name="batas_selatan" value={form.batas_selatan} onChange={onChange} className="flex-1 px-2 py-1 border rounded" placeholder="Batas selatan" />
                            )}
                          </div>
                          <div className="flex">
                            <span className="text-gray-500 w-20">Timur:</span>
                            {editId ? (
                              <span className="text-gray-800">Tanah Kosong</span>
                            ) : (
                              <input name="batas_timur" value={form.batas_timur} onChange={onChange} className="flex-1 px-2 py-1 border rounded" placeholder="Batas timur" />
                            )}
                          </div>
                          <div className="flex">
                            <span className="text-gray-500 w-20">Barat:</span>
                            {editId ? (
                              <span className="text-gray-800">Sungai Kecil</span>
                            ) : (
                              <input name="batas_barat" value={form.batas_barat} onChange={onChange} className="flex-1 px-2 py-1 border rounded" placeholder="Batas barat" />
                            )}
                          </div>
                        </div>
                      </div>

                      {!editId && (
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-sm text-gray-500">No. Pengajuan</label>
                            <input name="no_pengajuan" value={form.no_pengajuan} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" placeholder="SKHM-2024-001" />
                          </div>
                          <div>
                            <label className="text-sm text-gray-500">Tanggal Pengajuan</label>
                            <input type="date" name="tanggal_pengajuan" value={form.tanggal_pengajuan} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
                          </div>
                          <div>
                            <label className="text-sm text-gray-500">Status</label>
                            <select name="status" value={form.status} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg">
                              {['draft', 'verifikasi', 'revisi', 'disetujui', 'ditolak', 'selesai'].map(s => <option key={s}>{s}</option>)}
                            </select>
                          </div>
                          <div>
                            <label className="text-sm text-gray-500">Status Tanah</label>
                            <select name="status_tanah" value={form.status_tanah} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg">
                              {['HM', 'HGB', 'HP', 'HGU', 'lainnya'].map(s => <option key={s}>{s}</option>)}
                            </select>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Berkas Lampiran */}
                  <div className="bg-white rounded-xl p-6 shadow-sm border">
                    <div className="flex items-center gap-2 mb-4 pb-3 border-b">
                      <span className="text-2xl">📄</span>
                      <h4 className="text-lg font-semibold text-gray-800">Berkas Lampiran</h4>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {editId ? (
                        <>
                          <div className="border rounded-lg p-4 hover:bg-gray-50 cursor-pointer transition">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                                <span className="text-red-600 text-2xl">📄</span>
                              </div>
                              <div className="flex-1">
                                <p className="font-medium text-gray-800">ktp_budi.pdf</p>
                                <p className="text-xs text-gray-500">PDF Document</p>
                              </div>
                            </div>
                          </div>
                          <div className="border rounded-lg p-4 hover:bg-gray-50 cursor-pointer transition">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                                <span className="text-red-600 text-2xl">📄</span>
                              </div>
                              <div className="flex-1">
                                <p className="font-medium text-gray-800">surat_tanah_lama.pdf</p>
                                <p className="text-xs text-gray-500">PDF Document</p>
                              </div>
                            </div>
                          </div>
                        </>
                      ) : (
                        <div className="col-span-2">
                          <label className="block w-full border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 cursor-pointer transition">
                            <span className="text-4xl">📁</span>
                            <p className="mt-2 text-sm text-gray-600">Klik untuk upload berkas</p>
                            <p className="text-xs text-gray-400 mt-1">PDF, JPG, PNG (Max 5MB)</p>
                            <input type="file" className="hidden" multiple accept=".pdf,.jpg,.jpeg,.png" />
                          </label>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Column - AI Assistant & Notes */}
                <div className="space-y-6">
                  {/* AI Analyst Assistant */}
                  {editId && (
                    <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-6 shadow-sm border border-purple-200">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">🤖</span>
                          <h4 className="font-semibold text-gray-800">AI Analyst Assistant</h4>
                        </div>
                        <button className="px-3 py-1 bg-purple-600 text-white text-xs rounded-lg hover:bg-purple-700 font-medium">
                          Analisis Data
                        </button>
                      </div>
                      <div className="bg-white rounded-lg p-4 text-sm text-gray-600">
                        <p>Klik "Analisis Data" untuk mendapatkan insight tentang konsistensi data tanah dan risiko administratif.</p>
                      </div>
                    </div>
                  )}

                  {/* Catatan Admin */}
                  <div className="bg-yellow-50 rounded-xl p-6 shadow-sm border border-yellow-200">
                    <h4 className="font-semibold text-gray-800 mb-3">Catatan Admin</h4>
                    <textarea
                      name="keterangan"
                      value={form.keterangan}
                      onChange={onChange}
                      placeholder="Tambahkan catatan internal..."
                      rows={6}
                      className="w-full p-3 border border-yellow-300 rounded-lg text-sm focus:ring-2 focus:ring-yellow-400 focus:outline-none resize-none"
                    />
                  </div>

                  {/* Action Buttons for Create Mode */}
                  {!editId && (
                    <div className="bg-white rounded-xl p-6 shadow-sm border">
                      <div className="flex flex-col gap-3">
                        <button
                          type="button"
                          onClick={onSubmit}
                          disabled={loading}
                          className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium disabled:opacity-50"
                        >
                          {loading ? "Menyimpan..." : "Simpan Pengajuan"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setModalOpen(false)}
                          className="w-full py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
                        >
                          Batal
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
