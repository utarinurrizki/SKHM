import { useState } from 'react';
import { pemilikAPI } from '../../../services/api';

export default function FormPemilik() {
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        nama: '',
        email: '',
        no_telp: '',
        alamat: '',
        no_ktp: '',
    });

    const onChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Validasi form
            if (!form.nama || !form.email || !form.no_ktp) {
                alert('Mohon lengkapi data yang diperlukan (Nama, Email, No. KTP)');
                setLoading(false);
                return;
            }

            // Validasi email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(form.email)) {
                alert('Format email tidak valid');
                setLoading(false);
                return;
            }

            // Validasi no KTP (harus 16 digit)
            if (form.no_ktp.length !== 16) {
                alert('No. KTP harus 16 digit');
                setLoading(false);
                return;
            }

            console.log('Submitting data:', form);

            // Kirim ke API
            const response = await pemilikAPI.create(form);

            console.log('Response:', response.data);

            if (response.data.success) {
                alert(`✅ Data pemilik berhasil disimpan!\nID Pemilik: ${response.data.data.id}\n\nGunakan ID ini untuk pendaftaran SKHM.`);
                // Reset form
                setForm({
                    nama: '',
                    email: '',
                    no_telp: '',
                    alamat: '',
                    no_ktp: '',
                });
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
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-6">
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">
                        👤 Pendaftaran Pemilik Tanah
                    </h1>
                    <p className="text-gray-600">
                        Daftarkan data pemilik terlebih dahulu sebelum mengajukan SKHM
                    </p>
                </div>

                {/* Form Container */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                    <form onSubmit={onSubmit} className="space-y-6">
                        {/* Nama */}
                        <label className="block">
                            <span className="text-gray-700 font-medium">
                                Nama Lengkap <span className="text-red-500">*</span>
                            </span>
                            <input
                                type="text"
                                name="nama"
                                value={form.nama}
                                onChange={onChange}
                                placeholder="Masukkan nama lengkap sesuai KTP"
                                className="mt-1 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                required
                            />
                        </label>

                        {/* Email */}
                        <label className="block">
                            <span className="text-gray-700 font-medium">
                                Email <span className="text-red-500">*</span>
                            </span>
                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={onChange}
                                placeholder="contoh@email.com"
                                className="mt-1 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                required
                            />
                        </label>

                        {/* No. Telepon */}
                        <label className="block">
                            <span className="text-gray-700 font-medium">No. Telepon</span>
                            <input
                                type="tel"
                                name="no_telp"
                                value={form.no_telp}
                                onChange={onChange}
                                placeholder="081234567890"
                                className="mt-1 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            />
                        </label>

                        {/* No. KTP */}
                        <label className="block">
                            <span className="text-gray-700 font-medium">
                                No. KTP <span className="text-red-500">*</span>
                            </span>
                            <input
                                type="text"
                                name="no_ktp"
                                value={form.no_ktp}
                                onChange={onChange}
                                placeholder="3201234567890123 (16 digit)"
                                maxLength={16}
                                className="mt-1 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent font-mono"
                                required
                            />
                            <p className="mt-1 text-sm text-gray-500">
                                {form.no_ktp.length}/16 digit
                            </p>
                        </label>

                        {/* Alamat */}
                        <label className="block">
                            <span className="text-gray-700 font-medium">Alamat</span>
                            <textarea
                                name="alamat"
                                value={form.alamat}
                                onChange={onChange}
                                rows={3}
                                placeholder="Alamat lengkap sesuai KTP"
                                className="mt-1 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            />
                        </label>

                        {/* Info Box */}
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                            <div className="flex items-start gap-2">
                                <span className="text-blue-600 text-xl">ℹ️</span>
                                <div className="text-sm text-blue-800">
                                    <p className="font-medium mb-1">Informasi Penting:</p>
                                    <ul className="list-disc list-inside space-y-1">
                                        <li>Setelah data tersimpan, Anda akan mendapatkan ID Pemilik</li>
                                        <li>Gunakan ID Pemilik tersebut untuk pendaftaran SKHM</li>
                                        <li>Pastikan data yang dimasukkan sudah benar</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex justify-end gap-3 pt-4 border-t">
                            <button
                                type="button"
                                onClick={() => window.history.back()}
                                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
                            >
                                Batal
                            </button>
                            <button
                                type="submit"
                                disabled={loading}
                                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed font-medium"
                            >
                                {loading ? '⏳ Menyimpan...' : '💾 Simpan Data Pemilik'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
