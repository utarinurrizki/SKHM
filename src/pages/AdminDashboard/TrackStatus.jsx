import React, { useEffect, useMemo, useState } from "react";

const emptyForm = {
  pengajuan_id: "",
  status_sebelumnya: "",
  status_terbaru: "",
  dibuat_oleh: "",
  catatan: "",
};

export default function TrackStatus() {
  const [items, setItems] = useState([
    {
      id: 1,
      pengajuan_id: 1,
      status_sebelumnya: "Diajukan",
      status_terbaru: "Verifikasi",
      dibuat_oleh: 1,
      catatan: "Dokumen lengkap",
      created_at: new Date().toISOString(),
    },
  ]);

  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return items.filter(
      (it) =>
        String(it.id).includes(q) ||
        String(it.pengajuan_id).includes(q) ||
        (it.status_terbaru || "").toLowerCase().includes(q) ||
        (it.status_sebelumnya || "").toLowerCase().includes(q) ||
        (it.catatan || "").toLowerCase().includes(q)
    );
  }, [items, query]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const validate = () => {
    const errs = {};
    if (!String(form.pengajuan_id).trim()) errs.pengajuan_id = "Wajib diisi";
    if (!form.status_terbaru.trim()) errs.status_terbaru = "Wajib diisi";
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
    const { id: _id, created_at, ...rest } = it;
    setEditId(id);
    setForm({ ...emptyForm, ...rest, dibuat_oleh: rest.dibuat_oleh ?? "" });
    setErrors({});
    setModalOpen(true);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const normalized = {
      ...form,
      pengajuan_id: Number(form.pengajuan_id),
      dibuat_oleh: form.dibuat_oleh === "" ? null : Number(form.dibuat_oleh),
    };

    if (editId == null) {
      const id = items.length ? Math.max(...items.map((x) => x.id)) + 1 : 1;
      setItems((arr) => [{ id, ...normalized, created_at: new Date().toISOString() }, ...arr]);
    } else {
      setItems((arr) => arr.map((x) => (x.id === editId ? { ...x, ...normalized } : x)));
    }
    setModalOpen(false);
  };

  const onDelete = (id) => {
    if (!confirm("Hapus riwayat status ini?")) return;
    setItems((arr) => arr.filter((x) => x.id !== id));
  };

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e) => e.key === "Escape" && setModalOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [modalOpen]);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Track Status</h2>
        <div className="flex gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari (pengajuan/status/catatan)..."
            className="p-2 border rounded-lg w-72"
          />
          <button onClick={openCreate} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Tambah</button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="text-sm" style={{ minWidth: 1000 }}>
          <thead>
            <tr className="bg-gray-50 text-left text-gray-600 border-b">
              <th className="py-2 px-3">ID</th>
              <th className="py-2 px-3">Pengajuan</th>
              <th className="py-2 px-3">Sebelumnya</th>
              <th className="py-2 px-3">Terbaru</th>
              <th className="py-2 px-3">Dibuat Oleh</th>
              <th className="py-2 px-3">Catatan</th>
              <th className="py-2 px-3">Created</th>
              <th className="py-2 px-3 sticky right-0 bg-gray-50">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((it) => (
              <tr key={it.id} className="border-b last:border-none">
                <td className="py-2 px-3">{it.id}</td>
                <td className="py-2 px-3">{it.pengajuan_id}</td>
                <td className="py-2 px-3 whitespace-nowrap">{it.status_sebelumnya || "-"}</td>
                <td className="py-2 px-3 whitespace-nowrap font-semibold">{it.status_terbaru}</td>
                <td className="py-2 px-3">{it.dibuat_oleh ?? "-"}</td>
                <td className="py-2 px-3">{it.catatan || ""}</td>
                <td className="py-2 px-3 whitespace-nowrap">{new Date(it.created_at).toLocaleString("id-ID")}</td>
                <td className="py-2 px-3 whitespace-nowrap sticky right-0 bg-white">
                  <button onClick={() => openEdit(it.id)} className="px-3 py-1 text-blue-600 hover:underline">Edit</button>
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

      {modalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50" onClick={() => setModalOpen(false)}>
          <div className="bg-white rounded-xl w-full max-w-3xl shadow-lg flex flex-col max-h-[80vh]" onClick={(e) => e.stopPropagation()}>
            <div className="px-6 py-4 border-b flex items-center justify-between sticky top-0 bg-white z-10">
              <h3 className="text-lg font-semibold">{editId == null ? "Tambah Track Status" : "Ubah Track Status"}</h3>
              <button onClick={() => setModalOpen(false)} className="text-gray-500 hover:text-gray-800">✕</button>
            </div>
            <form onSubmit={onSubmit} className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm overflow-y-auto">
              <label className="block">
                <span className="text-gray-600">Pengajuan ID</span>
                <input name="pengajuan_id" value={form.pengajuan_id} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
                {errors.pengajuan_id && <span className="text-xs text-red-600">{errors.pengajuan_id}</span>}
              </label>
              <label className="block">
                <span className="text-gray-600">Status Sebelumnya</span>
                <input name="status_sebelumnya" value={form.status_sebelumnya} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
              </label>
              <label className="block">
                <span className="text-gray-600">Status Terbaru</span>
                <input name="status_terbaru" value={form.status_terbaru} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
                {errors.status_terbaru && <span className="text-xs text-red-600">{errors.status_terbaru}</span>}
              </label>
              <label className="block">
                <span className="text-gray-600">Dibuat Oleh (User ID, opsional)</span>
                <input name="dibuat_oleh" value={form.dibuat_oleh} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
              </label>
              <label className="block md:col-span-2">
                <span className="text-gray-600">Catatan</span>
                <textarea name="catatan" value={form.catatan} onChange={onChange} rows={3} className="mt-1 w-full p-2 border rounded-lg" />
              </label>
              <div className="md:col-span-2 flex justify-end gap-2 sticky bottom-0 bg-white py-3">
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
