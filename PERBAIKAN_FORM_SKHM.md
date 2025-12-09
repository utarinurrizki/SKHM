# 🔧 Perbaikan Form Pendaftaran SKHM

## ✅ Masalah yang Diperbaiki

### 1. **Data Tidak Tersimpan ke Database**
**Penyebab:**
- Form hanya menampilkan alert tanpa melakukan API call ke backend
- Tidak ada integrasi dengan API endpoint yang benar

**Solusi:**
- ✅ Menambahkan import `suratKeteranganAPI` dari `services/api.js`
- ✅ Mengimplementasikan fungsi `onSubmit` yang benar-benar mengirim data ke backend
- ✅ Menggunakan endpoint `POST /requirements/surat-keterangan` sesuai dokumentasi API

### 2. **Struktur Data Tidak Sesuai dengan API**
**Penyebab:**
- Field form menggunakan nama yang tidak sesuai dengan yang diharapkan API backend
- Contoh: `no_pengajuan` vs `no_surat`, `tanggal_pengajuan` vs `tanggal_surat`

**Solusi:**
- ✅ Mengupdate semua field name agar sesuai dengan API:
  - `no_pengajuan` → `no_surat`
  - `tanggal_pengajuan` → `tanggal_surat`
  - `penggunaan` → `keterangan`
- ✅ Menambahkan field `status` dengan default value `'draft'`

### 3. **Tidak Ada Feedback Loading**
**Penyebab:**
- User tidak tahu apakah proses submit sedang berjalan

**Solusi:**
- ✅ Menambahkan state `loading` untuk tracking status submit
- ✅ Disable tombol submit saat loading
- ✅ Mengubah text tombol menjadi "⏳ Menyimpan..." saat loading

### 4. **Error Handling Tidak Informatif**
**Penyebab:**
- Error message tidak menampilkan detail error dari backend

**Solusi:**
- ✅ Menambahkan validasi form sebelum submit
- ✅ Menampilkan error message yang detail dari response API
- ✅ Logging error ke console untuk debugging

---

## 📋 Cara Menggunakan Form

### Langkah-langkah:

1. **Isi Data Pemohon** (Required):
   - **Nama Pemohon (pemilik_id)**: Masukkan ID pemilik (harus sudah terdaftar di database)
   - **No. Surat**: Opsional, akan di-generate otomatis jika kosong
   - **Tanggal Surat**: Default hari ini
   - **Status**: Default "draft"

2. **Isi Data Tanah** (Required):
   - **Alamat Lokasi Tanah**: Alamat lengkap lokasi tanah
   - **Luas Tanah (m²)**: Luas tanah dalam meter persegi
   - **Status Tanah**: Pilih HM/HGB/HP/HGU/lainnya
   - **Batas-batas Tanah**: Utara, Selatan, Timur, Barat

3. **Keterangan Tambahan** (Optional):
   - Informasi tambahan jika diperlukan

4. **Klik Tombol "💾 Simpan"**
   - Form akan divalidasi
   - Data akan dikirim ke backend
   - Jika berhasil, form akan di-reset dan muncul alert sukses

---

## 🔍 Troubleshooting

### ❌ Error: "Mohon lengkapi data yang diperlukan"
**Solusi:** Pastikan field berikut sudah diisi:
- Pemilik ID
- Lokasi Tanah
- Luas Tanah

### ❌ Error: "pemilik_id not found" atau sejenisnya
**Solusi:** 
- Pastikan ID pemilik yang dimasukkan sudah terdaftar di database
- Cek di tabel `pemilik` untuk melihat ID yang valid
- Atau buat data pemilik terlebih dahulu melalui endpoint `POST /requirements/pemilik`

### ❌ Error: "Unauthorized" atau "Token invalid"
**Solusi:**
- Pastikan user sudah login
- Token JWT tersimpan di localStorage dengan key `'auth'`
- Cek di browser DevTools > Application > Local Storage

### ❌ Data tidak muncul di Admin Dashboard
**Kemungkinan Penyebab:**
1. Backend API tidak berjalan (port 3000)
2. Database tidak terkoneksi
3. Data berhasil disimpan tapi admin dashboard belum refresh

**Solusi:**
1. Pastikan backend berjalan: `npm run dev` atau `node server.js`
2. Cek koneksi database di `.env` file
3. Refresh halaman admin dashboard
4. Cek di browser Network tab untuk melihat response API

---

## 🧪 Testing

### 1. Test dengan Browser DevTools
```javascript
// Buka Console dan jalankan:
console.log('Auth:', localStorage.getItem('auth'));

// Cek apakah token ada
const auth = JSON.parse(localStorage.getItem('auth') || '{}');
console.log('Token:', auth.token);
```

### 2. Test API Endpoint Langsung
```bash
# Test create surat keterangan
curl -X POST http://localhost:3000/api/requirements/surat-keterangan \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "pemilik_id": 1,
    "no_surat": "SKHM-TEST-001",
    "tanggal_surat": "2024-01-01",
    "lokasi_tanah": "Jl. Test No. 123",
    "luas_tanah": "500",
    "status_tanah": "HM",
    "keterangan": "Test data",
    "status": "draft"
  }'
```

### 3. Cek Data di Database
```sql
-- Cek data surat keterangan terbaru
SELECT * FROM surat_keterangan ORDER BY created_at DESC LIMIT 5;

-- Cek data pemilik
SELECT * FROM pemilik;
```

---

## 📝 Perubahan Kode

### File yang Diubah:
- `src/pages/User/layanan/PendaftaranSKHM.jsx`

### Import yang Ditambahkan:
```javascript
import { suratKeteranganAPI } from '../../services/api';
import { useNavigate } from 'react-router-dom';
```

### State yang Ditambahkan:
```javascript
const [loading, setLoading] = useState(false);
```

### Field yang Diubah:
- `no_pengajuan` → `no_surat`
- `tanggal_pengajuan` → `tanggal_surat`
- `penggunaan` → `keterangan`

---

## 🎯 Next Steps

1. **Buat Data Pemilik Terlebih Dahulu**
   - Gunakan endpoint `POST /requirements/pemilik` untuk membuat data pemilik
   - Atau buat form pendaftaran pemilik di frontend

2. **Implementasi Upload File**
   - Saat ini form belum menghandle upload file
   - Perlu menambahkan state untuk file dan menggunakan FormData

3. **Redirect Setelah Submit**
   - Uncomment line `navigate('/user/layanan/tracking')` jika route sudah ada
   - Atau redirect ke halaman daftar pengajuan

4. **Validasi yang Lebih Baik**
   - Tambahkan validasi format (email, nomor telepon, dll)
   - Tambahkan validasi panjang karakter
   - Tambahkan validasi tipe file untuk upload

---

## 📞 Bantuan Lebih Lanjut

Jika masih ada masalah:
1. Cek console browser untuk error message
2. Cek Network tab untuk melihat request/response API
3. Cek backend logs untuk error dari server
4. Pastikan backend API sudah berjalan di port 3000
