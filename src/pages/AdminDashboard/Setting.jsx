import React, { useEffect, useMemo, useState } from "react";

const defaults = [
  { key_name: "nomor_awalan_pengajuan", value: "SKHM", deskripsi: "Awalan nomor pengajuan" },
  { key_name: "format_nomor_pengajuan", value: "SKHM/YYYY/MMDD/XXXX", deskripsi: "Format penomoran pengajuan" },
  { key_name: "masa_berlaku_surat", value: "365", deskripsi: "Masa berlaku surat dalam hari" },
  { key_name: "jabatan_penandatangan", value: "Kepala Desa", deskripsi: "Jabatan penandatangan surat" },
  { key_name: "nama_penandatangan", value: "", deskripsi: "Nama penandatangan surat" },
  { key_name: "nip_penandatangan", value: "", deskripsi: "NIP penandatangan surat" },
  { key_name: "max_size_upload", value: "2048", deskripsi: "Maksimal ukuran file upload dalam KB" },
  { key_name: "allowed_file_types", value: "pdf,jpg,jpeg,png", deskripsi: "Tipe file yang diizinkan untuk diupload" },
];

const emptyForm = { key_name: "", value: "", deskripsi: "" };

export default function Setting() {
  const [items, setItems] = useState(() =>
    defaults.map((d, i) => ({ id: i + 1, ...d, created_at: new Date().toISOString(), updated_at: new Date().toISOString() }))
  );
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return items.filter(
      (it) =>
        (it.key_name || "").toLowerCase().includes(q) ||
        (it.value || "").toLowerCase().includes(q) ||
        (it.deskripsi || "").toLowerCase().includes(q)
    );
  }, [items, query]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const validate = () => {
    const errs = {};
    if (!form.key_name.trim()) errs.key_name = "Wajib diisi";
    if (!form.value.trim()) errs.value = "Wajib diisi";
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

  const onSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (editId == null) {
      // prevent duplicate key_name
      if (items.some((x) => x.key_name === form.key_name)) {
        setErrors({ key_name: "Key sudah ada" });
        return;
      }
      const id = items.length ? Math.max(...items.map((x) => x.id)) + 1 : 1;
      const now = new Date().toISOString();
      setItems((arr) => [{ id, ...form, created_at: now, updated_at: now }, ...arr]);
    } else {
      const now = new Date().toISOString();
      setItems((arr) => arr.map((x) => (x.id === editId ? { ...x, ...form, updated_at: now } : x)));
    }
    setModalOpen(false);
  };

  const onDelete = (id) => {
    if (!confirm("Hapus setting ini?")) return;
    setItems((arr) => arr.filter((x) => x.id !== id));
  };

  // Escape untuk tutup
  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e) => e.key === "Escape" && setModalOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [modalOpen]);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Setting</h2>
        <div className="flex gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari setting..."
            className="p-2 border rounded-lg w-64"
          />
          <button onClick={openCreate} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Tambah
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="text-sm" style={{ minWidth: 900 }}>
          <thead>
            <tr className="bg-gray-50 text-left text-gray-600 border-b">
              <th className="py-2 px-3">Key</th>
              <th className="py-2 px-3">Value</th>
              <th className="py-2 px-3">Deskripsi</th>
              <th className="py-2 px-3">Updated</th>
              <th className="py-2 px-3 sticky right-0 bg-gray-50">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((it) => (
              <tr key={it.id} className="border-b last:border-none">
                <td className="py-2 px-3 whitespace-nowrap font-mono">{it.key_name}</td>
                <td className="py-2 px-3 whitespace-nowrap">{it.value}</td>
                <td className="py-2 px-3">{it.deskripsi}</td>
                <td className="py-2 px-3 whitespace-nowrap">{new Date(it.updated_at).toLocaleString("id-ID")}</td>
                <td className="py-2 px-3 whitespace-nowrap sticky right-0 bg-white">
                  <button onClick={() => openEdit(it.id)} className="px-3 py-1 text-blue-600 hover:underline">Edit</button>
                  <button onClick={() => onDelete(it.id)} className="ml-2 px-3 py-1 text-red-600 hover:underline">Hapus</button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="py-6 text-center text-gray-500">Tidak ada data</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50" onClick={() => setModalOpen(false)}>
          <div className="bg-white rounded-xl w-full max-w-2xl shadow-lg flex flex-col max-h-[80vh]" onClick={(e) => e.stopPropagation()}>
            <div className="px-6 py-4 border-b flex items-center justify-between sticky top-0 bg-white z-10">
              <h3 className="text-lg font-semibold">{editId == null ? "Tambah Setting" : "Ubah Setting"}</h3>
              <button onClick={() => setModalOpen(false)} className="text-gray-500 hover:text-gray-800">✕</button>
            </div>
            <form onSubmit={onSubmit} className="p-6 grid grid-cols-1 gap-4 text-sm overflow-y-auto">
              <label className="block">
                <span className="text-gray-600">Key</span>
                <input name="key_name" value={form.key_name} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg font-mono" />
                {errors.key_name && <span className="text-xs text-red-600">{errors.key_name}</span>}
              </label>
              <label className="block">
                <span className="text-gray-600">Value</span>
                <input name="value" value={form.value} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
                {errors.value && <span className="text-xs text-red-600">{errors.value}</span>}
              </label>
              <label className="block">
                <span className="text-gray-600">Deskripsi</span>
                <textarea name="deskripsi" value={form.deskripsi} onChange={onChange} rows={3} className="mt-1 w-full p-2 border rounded-lg" />
              </label>
              <div className="flex justify-end gap-2 sticky bottom-0 bg-white py-3">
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

