import { useState } from 'react';
import { pengajuanAPI } from '../../../services/api';
import { useNavigate } from 'react-router-dom';

export default function PendaftaranSKHM() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [files, setFiles] = useState({
    ktp: null,
    sertifikat: null,
    surat_keterangan: null,
    dokumen_pendukung: []
  });
  const [form, setForm] = useState({
    pemilik_id: '',
    keterangan: '',
  });

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const onFileChange = (e) => {
    const { name, files: fileList } = e.target;
    if (name === 'dokumen_pendukung') {
      setFiles({ ...files, [name]: Array.from(fileList) });
    } else {
      setFiles({ ...files, [name]: fileList[0] });
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Validasi form
      if (!form.pemilik_id) {
        alert('Mohon masukkan ID Pemilik');
        setLoading(false);
        return;
      }

      // Prepare FormData untuk upload file
      const formData = new FormData();
      formData.append('pemilik_id', form.pemilik_id);
      formData.append('keterangan', form.keterangan || 'Pengajuan SKHM');

      // Append files jika ada
      if (files.ktp) formData.append('ktp', files.ktp);
      if (files.sertifikat) formData.append('sertifikat', files.sertifikat);
      if (files.surat_keterangan) formData.append('surat_keterangan', files.surat_keterangan);

      // Append multiple dokumen pendukung
      files.dokumen_pendukung.forEach((file) => {
        formData.append('dokumen_pendukung[]', file);
      });

      console.log('Submitting pengajuan...');

      // Kirim ke API
      const response = await pengajuanAPI.create(formData);

      console.log('Response:', response.data);

      if (response.data.success) {
        alert(`✅ Pengajuan SKHM berhasil disimpan!\nID Pengajuan: ${response.data.data.id}\nStatus: ${response.data.data.status}`);
        // Reset form
        setForm({
          pemilik_id: '',
          keterangan: '',
        });
        setFiles({
          ktp: null,
          sertifikat: null,
          surat_keterangan: null,
          dokumen_pendukung: []
        });
        // Redirect ke halaman tracking
        // navigate('/user/layanan/tracking');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Gagal menyimpan data!';
      alert(`❌ ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            📋 Pengajuan SKHM
          </h1>
          <p className="text-gray-600">
            Surat Keterangan Hak Milik - Formulir Pengajuan untuk User
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <form onSubmit={onSubmit} className="space-y-6">

            {/* ======================= 1. DATA PEMOHON ======================= */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-blue-600 text-2xl">👤</span>
                <h3 className="font-semibold text-lg text-gray-800">Data Pemohon</h3>
              </div>

              <div className="space-y-4">
                <label className="block">
                  <span className="text-gray-700 font-medium">
                    ID Pemilik <span className="text-red-500">*</span>
                  </span>
                  <input
                    type="number"
                    name="pemilik_id"
                    value={form.pemilik_id}
                    onChange={onChange}
                    placeholder="Masukkan ID Pemilik (contoh: 1)"
                    className="mt-2 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                  <p className="mt-1 text-sm text-gray-500">
                    💡 Gunakan ID Pemilik yang sudah terdaftar. Jika belum punya, daftarkan data pemilik terlebih dahulu.
                  </p>
                </label>

                <label className="block">
                  <span className="text-gray-700 font-medium">Keterangan</span>
                  <textarea
                    name="keterangan"
                    value={form.keterangan}
                    onChange={onChange}
                    rows={3}
                    placeholder="Keterangan pengajuan (opsional)"
                    className="mt-2 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </label>
              </div>
            </div>

            {/* ======================= 2. UPLOAD DOKUMEN ======================= */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-green-600 text-2xl">�</span>
                <h3 className="font-semibold text-lg text-gray-800">Upload Dokumen</h3>
              </div>

              <div className="space-y-4">
                {/* KTP */}
                <label className="block">
                  <span className="text-gray-700 font-medium">
                    📇 KTP (Kartu Tanda Penduduk)
                  </span>
                  <input
                    type="file"
                    name="ktp"
                    onChange={onFileChange}
                    accept=".jpg,.jpeg,.png,.pdf"
                    className="mt-2 w-full p-3 border border-gray-300 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  />
                  {files.ktp && (
                    <p className="mt-1 text-sm text-green-600">✅ {files.ktp.name}</p>
                  )}
                </label>

                {/* Sertifikat */}
                <label className="block">
                  <span className="text-gray-700 font-medium">
                    📜 Sertifikat Tanah
                  </span>
                  <input
                    type="file"
                    name="sertifikat"
                    onChange={onFileChange}
                    accept=".jpg,.jpeg,.png,.pdf"
                    className="mt-2 w-full p-3 border border-gray-300 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  />
                  {files.sertifikat && (
                    <p className="mt-1 text-sm text-green-600">✅ {files.sertifikat.name}</p>
                  )}
                </label>

                {/* Surat Keterangan */}
                <label className="block">
                  <span className="text-gray-700 font-medium">
                    📋 Surat Keterangan
                  </span>
                  <input
                    type="file"
                    name="surat_keterangan"
                    onChange={onFileChange}
                    accept=".jpg,.jpeg,.png,.pdf"
                    className="mt-2 w-full p-3 border border-gray-300 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  />
                  {files.surat_keterangan && (
                    <p className="mt-1 text-sm text-green-600">✅ {files.surat_keterangan.name}</p>
                  )}
                </label>

                {/* Dokumen Pendukung */}
                <label className="block">
                  <span className="text-gray-700 font-medium">
                    📎 Dokumen Pendukung (Max 5 file)
                  </span>
                  <input
                    type="file"
                    name="dokumen_pendukung"
                    onChange={onFileChange}
                    accept=".jpg,.jpeg,.png,.pdf"
                    multiple
                    className="mt-2 w-full p-3 border border-gray-300 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  />
                  {files.dokumen_pendukung.length > 0 && (
                    <div className="mt-2 space-y-1">
                      {files.dokumen_pendukung.map((file, index) => (
                        <p key={index} className="text-sm text-green-600">
                          ✅ {file.name}
                        </p>
                      ))}
                    </div>
                  )}
                </label>

                {/* Info Box */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start gap-2">
                    <span className="text-blue-600 text-xl">ℹ️</span>
                    <div className="text-sm text-blue-800">
                      <p className="font-medium mb-1">Informasi Upload:</p>
                      <ul className="list-disc list-inside space-y-1">
                        <li>Format file: JPG, PNG, PDF</li>
                        <li>Ukuran maksimal: 5MB per file</li>
                        <li>Dokumen pendukung maksimal 5 file</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ======================= ACTION BUTTONS ======================= */}
            <div className="flex justify-end gap-3 pt-4 border-t">
              <button
                type="button"
                onClick={() => window.history.back()}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
              >
                ❌ Batal
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed font-medium"
              >
                {loading ? '⏳ Mengirim...' : '� Kirim Pengajuan'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
