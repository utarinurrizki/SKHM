import React, { useMemo, useState } from "react";

const emptyForm = {
  pengajuan_id: "",
  jenis_dokumen_id: "",
  nama_file: "",
  path: "",
  original_name: "",
  ukuran: "",
  tipe_file: "",
  status: "pending",
  catatan: "",
};

export default function Dokumen() {
  const [items, setItems] = useState([
    {
      id: 1,
      pengajuan_id: 1,
      jenis_dokumen_id: 1,
      nama_file: "SKHM-0001.pdf",
      path: "/uploads/SKHM-0001.pdf",
      original_name: "scan_skhm_0001.pdf",
      ukuran: 154323,
      tipe_file: "application/pdf",
      status: "valid",
      catatan: "",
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
        it.nama_file.toLowerCase().includes(q) ||
        (it.original_name || "").toLowerCase().includes(q) ||
        (it.tipe_file || "").toLowerCase().includes(q) ||
        (it.status || "").toLowerCase().includes(q)
    );
  }, [items, query]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const validate = () => {
    const req = [
      "pengajuan_id",
      "jenis_dokumen_id",
      "nama_file",
      "path",
      "original_name",
      "ukuran",
      "tipe_file",
    ];
    const errs = {};
    req.forEach((k) => {
      if (!String(form[k]).trim()) errs[k] = "Wajib diisi";
    });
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
    setForm({ ...emptyForm, ...rest });
    setErrors({});
    setModalOpen(true);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (editId == null) {
      const id = items.length ? Math.max(...items.map((x) => x.id)) + 1 : 1;
      const now = new Date().toISOString();
      const record = {
        id,
        ...form,
        pengajuan_id: Number(form.pengajuan_id),
        jenis_dokumen_id: Number(form.jenis_dokumen_id),
        ukuran: Number(form.ukuran),
        created_at: now,
        updated_at: now,
      };
      setItems((arr) => [record, ...arr]);
    } else {
      const now = new Date().toISOString();
      setItems((arr) =>
        arr.map((x) =>
          x.id === editId
            ? {
                ...x,
                ...form,
                pengajuan_id: Number(form.pengajuan_id),
                jenis_dokumen_id: Number(form.jenis_dokumen_id),
                ukuran: Number(form.ukuran),
                updated_at: now,
              }
            : x
        )
      );
    }
    setModalOpen(false);
  };

  const onDelete = (id) => {
    if (!confirm("Hapus data ini?")) return;
    setItems((arr) => arr.filter((x) => x.id !== id));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Dokumen</h2>
        <div className="flex gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari dokumen..."
            className="p-2 border rounded-lg w-64"
          />
          <button onClick={openCreate} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Tambah
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="text-sm" style={{ minWidth: 1100 }}>
          <thead>
            <tr className="bg-gray-50 text-left text-gray-600 border-b">
              <th className="py-2 px-3">ID</th>
              <th className="py-2 px-3">Pengajuan</th>
              <th className="py-2 px-3">Jenis</th>
              <th className="py-2 px-3">Nama File</th>
              <th className="py-2 px-3">Path</th>
              <th className="py-2 px-3">Original</th>
              <th className="py-2 px-3">Ukuran</th>
              <th className="py-2 px-3">Tipe</th>
              <th className="py-2 px-3">Status</th>
              <th className="py-2 px-3">Updated</th>
              <th className="py-2 px-3 sticky right-0 bg-gray-50">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((it) => (
              <tr key={it.id} className="border-b last:border-none">
                <td className="py-2 px-3">{it.id}</td>
                <td className="py-2 px-3">{it.pengajuan_id}</td>
                <td className="py-2 px-3">{it.jenis_dokumen_id}</td>
                <td className="py-2 px-3 whitespace-nowrap">{it.nama_file}</td>
                <td className="py-2 px-3 whitespace-nowrap">{it.path}</td>
                <td className="py-2 px-3 whitespace-nowrap">{it.original_name}</td>
                <td className="py-2 px-3">{it.ukuran}</td>
                <td className="py-2 px-3">{it.tipe_file}</td>
                <td className="py-2 px-3">
                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      it.status === "valid"
                        ? "bg-green-100 text-green-700"
                        : it.status === "invalid"
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {it.status}
                  </span>
                </td>
                <td className="py-2 px-3 whitespace-nowrap">{new Date(it.updated_at).toLocaleString("id-ID")}</td>
                <td className="py-2 px-3 whitespace-nowrap sticky right-0 bg-white">
                  <button onClick={() => openEdit(it.id)} className="px-3 py-1 text-blue-600 hover:underline">Edit</button>
                  <button onClick={() => onDelete(it.id)} className="ml-2 px-3 py-1 text-red-600 hover:underline">Hapus</button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={11} className="py-6 text-center text-gray-500">Tidak ada data</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl w-full max-w-3xl shadow-lg">
            <div className="px-6 py-4 border-b flex items-center justify-between">
              <h3 className="text-lg font-semibold">{editId == null ? "Tambah Dokumen" : "Ubah Dokumen"}</h3>
              <button onClick={() => setModalOpen(false)} className="text-gray-500 hover:text-gray-800">✕</button>
            </div>
            <form onSubmit={onSubmit} className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <label className="block">
                <span className="text-gray-600">Pengajuan ID</span>
                <input name="pengajuan_id" value={form.pengajuan_id} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
                {errors.pengajuan_id && <span className="text-xs text-red-600">{errors.pengajuan_id}</span>}
              </label>
              <label className="block">
                <span className="text-gray-600">Jenis Dokumen ID</span>
                <input name="jenis_dokumen_id" value={form.jenis_dokumen_id} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
                {errors.jenis_dokumen_id && <span className="text-xs text-red-600">{errors.jenis_dokumen_id}</span>}
              </label>
              <label className="block md:col-span-2">
                <span className="text-gray-600">Nama File</span>
                <input name="nama_file" value={form.nama_file} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
                {errors.nama_file && <span className="text-xs text-red-600">{errors.nama_file}</span>}
              </label>
              <label className="block md:col-span-2">
                <span className="text-gray-600">Path</span>
                <input name="path" value={form.path} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
                {errors.path && <span className="text-xs text-red-600">{errors.path}</span>}
              </label>
              <label className="block md:col-span-2">
                <span className="text-gray-600">Original Name</span>
                <input name="original_name" value={form.original_name} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
                {errors.original_name && <span className="text-xs text-red-600">{errors.original_name}</span>}
              </label>
              <label className="block">
                <span className="text-gray-600">Ukuran (bytes)</span>
                <input name="ukuran" value={form.ukuran} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
                {errors.ukuran && <span className="text-xs text-red-600">{errors.ukuran}</span>}
              </label>
              <label className="block">
                <span className="text-gray-600">Tipe File</span>
                <input name="tipe_file" value={form.tipe_file} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg" />
                {errors.tipe_file && <span className="text-xs text-red-600">{errors.tipe_file}</span>}
              </label>
              <label className="block">
                <span className="text-gray-600">Status</span>
                <select name="status" value={form.status} onChange={onChange} className="mt-1 w-full p-2 border rounded-lg">
                  <option value="pending">pending</option>
                  <option value="valid">valid</option>
                  <option value="invalid">invalid</option>
                </select>
              </label>
              <label className="block md:col-span-2">
                <span className="text-gray-600">Catatan</span>
                <textarea name="catatan" value={form.catatan} onChange={onChange} rows={3} className="mt-1 w-full p-2 border rounded-lg" />
              </label>
              <div className="md:col-span-2 flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-lg border">Batal</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">Simpan</button>
              </div>
            </form>
            <div className="px-6 pb-4 text-xs text-gray-500">
              Catatan: id bersifat auto-increment. Kolom created_at/updated_at diisi otomatis.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

