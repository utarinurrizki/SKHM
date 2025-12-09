import React, { useEffect, useMemo, useState } from "react";

const emptyForm = {
  pengajuan_id: "",
  no_surat: "",
  tanggal_terbit: "",
  masa_berlaku: "",
  file_path: "",
  ditandatangani_oleh: "",
  jabatan_penandatangan: "",
};

export default function SuratKeterangan() {
  const [items, setItems] = useState([
    {
      id: 1,
      pengajuan_id: 1,
      no_surat: "SKHM/2025/1113/0001",
      tanggal_terbit: "2025-11-13",
      masa_berlaku: "2026-11-12",
      file_path: "/surat/SKHM-0001.pdf",
      ditandatangani_oleh: 10,
      jabatan_penandatangan: "Kepala Desa",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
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
        (it.no_surat || "").toLowerCase().includes(q) ||
        (it.jabatan_penandatangan || "").toLowerCase().includes(q)
    );
  }, [items, query]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const validate = () => {
    const errs = {};
    if (!String(form.pengajuan_id).trim()) errs.pengajuan_id = "Wajib diisi";
    if (!form.no_surat.trim()) errs.no_surat = "Wajib diisi";
    if (!form.tanggal_terbit.trim()) errs.tanggal_terbit = "Wajib diisi";
    if (!form.masa_berlaku.trim()) errs.masa_berlaku = "Wajib diisi";
    if (!form.file_path.trim()) errs.file_path = "Wajib diisi";
    if (!form.jabatan_penandatangan.trim()) errs.jabatan_penandatangan = "Wajib diisi";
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
    setForm({ ...emptyForm, ...rest, ditandatangani_oleh: rest.ditandatangani_oleh ?? "" });
    setErrors({});
    setModalOpen(true);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const normalized = {
      ...form,
      pengajuan_id: Number(form.pengajuan_id),
      ditandatangani_oleh: form.ditandatangani_oleh === "" ? null : Number(form.ditandatangani_oleh),
    };

    if (editId == null) {
      const id = items.length ? Math.max(...items.map((x) => x.id)) + 1 : 1;
      const now = new Date().toISOString();
      setItems((arr) => [{ id, ...normalized, created_at: now, updated_at: now }, ...arr]);
    } else {
      const now = new Date().toISOString();
      setItems((arr) => arr.map((x) => (x.id === editId ? { ...x, ...normalized, updated_at: now } : x)));
    }
    setModalOpen(false);
  };

  const onDelete = (id) => {
    if (!confirm("Hapus surat ini?")) return;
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
        <h2 className="text-2xl font-bold">Surat Keterangan</h2>
        <div className="flex gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari (no surat/pengajuan/jabatan)..."
            className="p-2 border rounded-lg w-72"
          />
          <button onClick={openCreate} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Tambah</button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="text-sm" style={{ minWidth: 1100 }}>
          <thead>
            <tr className="bg-gray-50 text-left text-gray-600 border-b">
              <th className="py-2 px-3">ID</th>
              <th className="py-2 px-3">Pengajuan</th>
              <th className="py-2 px-3">No. Surat</th>
              <th className="py-2 px-3">Tgl Terbit</th>
              <th className="py-2 px-3">Masa Berlaku</th>
              <th className="py-2 px-3">File</th>
              <th className="py-2 px-3">Ditandatangani Oleh</th>
              <th className="py-2 px-3">Jabatan</th>
              <th className="py-2 px-3">Updated</th>
              <th className="py-2 px-3 sticky right-0 bg-gray-50">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((it) => (
              <tr key={it.id} className="border-b last:border-none">
                <td className="py-2 px-3">{it.id}</td>
                <td className="py-2 px-3">{it.pengajuan_id}</td>
                <td className="py-2 px-3 whitespace-nowrap font-mono">{it.no_surat}</td>
                <td className="py-2 px-3 whitespace-nowrap">{it.tanggal_terbit}</td>
                <td className="py-2 px-3 whitespace-nowrap">{it.masa_berlaku}</td>
                <td className="py-2 px-3 whitespace-nowrap">{it.file_path}</td>
                <td className="py-2 px-3">{it.ditandatangani_oleh ?? "-"}</td>
                <td className="py-2 px-3 whitespace-nowrap">{it.jabatan_penandatangan}</td>
                <td className="py-2 px-3 whitespace-nowrap">{new Date(it.updated_at).toLocaleString("id-ID")}</td>
                <td className="py-2 px-3 whitespace-nowrap sticky right-0 bg-white">
                  <button onClick={() => openEdit(it.id)} className="px-3 py-1 text-blue-600 hover:underline">Edit</button>
                  <button onClick={() => onDelete(it.id)} className="ml-2 px-3 py-1 text-red-600 hover:underline">Hapus</button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={10} className="py-6 text-center text-gray-500">Tidak ada data</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50" onClick={() => setModalOpen(false)}>
          <div className="bg-white rounded-xl w-full max-w-4xl shadow-lg flex flex-col max-h-[85vh]" onClick={(e) => e.stopPropagation()}>
            <div className="px-6 py-4 border-b flex items-center justify-between sticky top-0 bg-white z-10">
              <h3 className="text-lg font-semibold">{editId == null ? "Tambah Surat Keterangan" : "Ubah Surat Keterangan"}</h3>
              <button onClick={() => setModalOpen(false)} className="text-gray-500 hover:text-gray-800">✕</button>
            </div>
            <form onSubmit={onSubmit} className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm overflow-y-auto">
              <label className="block">
                <span className="text-gray-600">Pengajuan ID</span>
                <input name="pengajuan_id" value={form.pengajuan_id} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
                {errors.pengajuan_id && <span className="text-xs text-red-600">{errors.pengajuan_id}</span>}
              </label>
              <label className="block">
                <span className="text-gray-600">No. Surat</span>
                <input name="no_surat" value={form.no_surat} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg font-mono" />
                {errors.no_surat && <span className="text-xs text-red-600">{errors.no_surat}</span>}
              </label>
              <label className="block">
                <span className="text-gray-600">Tanggal Terbit</span>
                <input type="date" name="tanggal_terbit" value={form.tanggal_terbit} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
                {errors.tanggal_terbit && <span className="text-xs text-red-600">{errors.tanggal_terbit}</span>}
              </label>
              <label className="block">
                <span className="text-gray-600">Masa Berlaku</span>
                <input type="date" name="masa_berlaku" value={form.masa_berlaku} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
                {errors.masa_berlaku && <span className="text-xs text-red-600">{errors.masa_berlaku}</span>}
              </label>
              <label className="block md:col-span-2">
                <span className="text-gray-600">File Path</span>
                <input name="file_path" value={form.file_path} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
                {errors.file_path && <span className="text-xs text-red-600">{errors.file_path}</span>}
              </label>
              <label className="block">
                <span className="text-gray-600">Ditandatangani Oleh (User ID, opsional)</span>
                <input name="ditandatangani_oleh" value={form.ditandatangani_oleh} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
              </label>
              <label className="block">
                <span className="text-gray-600">Jabatan Penandatangan</span>
                <input name="jabatan_penandatangan" value={form.jabatan_penandatangan} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
                {errors.jabatan_penandatangan && <span className="text-xs text-red-600">{errors.jabatan_penandatangan}</span>}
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
 
