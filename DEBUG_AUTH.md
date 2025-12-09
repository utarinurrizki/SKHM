# 🔐 Debug Authentication Issue

## Error yang Muncul:
```
localhost:5173 says
❌ Anda tidak memiliki izin untuk mengakses resource ini
```

## Penyebab Kemungkinan:

### 1. User Belum Login
- Token JWT tidak ada di localStorage
- Session expired

### 2. Token Invalid/Expired
- Token sudah kadaluarsa
- Token format salah

### 3. Backend Authorization Failed
- Endpoint memerlukan role tertentu (admin/petugas)
- User role tidak sesuai

---

## 🛠️ Cara Debug:

### Step 1: Cek Token di Browser

1. Buka **Browser DevTools** (tekan `F12`)
2. Buka tab **Console**
3. Jalankan command berikut:

```javascript
// Cek apakah ada token
const auth = JSON.parse(localStorage.getItem('auth') || '{}');
console.log('Auth Data:', auth);
console.log('Token:', auth.token);
console.log('User:', auth.user);
console.log('Role:', auth.user?.role);
```

**Expected Output:**
```javascript
{
  token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  user: {
    id: 1,
    username: "john_doe",
    email: "john@example.com",
    role: "user"  // atau "admin" atau "petugas"
  }
}
```

**Jika Output Kosong `{}`:**
- ❌ User belum login
- ✅ **Solusi:** Login terlebih dahulu

---

### Step 2: Cek Network Request

1. Buka tab **Network** di DevTools
2. Refresh halaman atau submit form
3. Cari request yang gagal (warna merah)
4. Klik request tersebut
5. Lihat:
   - **Headers** → Apakah ada `Authorization: Bearer <token>`?
   - **Response** → Apa pesan error dari backend?

---

### Step 3: Test Login

Jika belum login, lakukan login terlebih dahulu:

#### Option A: Via UI
1. Buka halaman login: `http://localhost:5173/login`
2. Login dengan credentials yang valid
3. Setelah login, coba akses form lagi

#### Option B: Via Console (Quick Test)
```javascript
// Test login via console
fetch('http://localhost:3000/api/auth/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    email: 'admin@example.com',  // Ganti dengan email yang valid
    password: 'password123'       // Ganti dengan password yang valid
  })
})
.then(res => res.json())
.then(data => {
  console.log('Login Response:', data);
  if (data.token) {
    // Simpan token
    localStorage.setItem('auth', JSON.stringify({
      token: data.token,
      user: data.user
    }));
    console.log('✅ Token saved! Refresh halaman.');
  }
})
.catch(err => console.error('❌ Login failed:', err));
```

---

### Step 4: Cek Role User

Endpoint `POST /requirements/surat-keterangan` mungkin memerlukan role tertentu.

**Cek dokumentasi API:**
```markdown
### Create Surat Keterangan (Admin/Petugas Only)
**POST** `/requirements/surat-keterangan`
```

**⚠️ PENTING:** Endpoint ini hanya bisa diakses oleh **Admin** atau **Petugas**, BUKAN user biasa!

**Solusi:**
1. Login sebagai admin atau petugas
2. Atau gunakan endpoint yang sesuai untuk user biasa

---

## 🔧 Perbaikan Kode

Berdasarkan dokumentasi API, untuk **user biasa** seharusnya menggunakan endpoint **Pengajuan SKHM**, bukan Surat Keterangan!

### Endpoint yang Benar untuk User:

```javascript
POST /requirements/pengajuan
```

Bukan:
```javascript
POST /requirements/surat-keterangan  // ❌ Hanya untuk Admin/Petugas
```

---

## ✅ Solusi Lengkap:

### Option 1: Ubah Endpoint (Recommended untuk User)

Ubah di `PendaftaranSKHM.jsx`:

```javascript
// SEBELUM (SALAH untuk user biasa):
import { suratKeteranganAPI } from '../../../services/api';
const response = await suratKeteranganAPI.create(dataToSubmit);

// SESUDAH (BENAR untuk user biasa):
import { pengajuanAPI } from '../../../services/api';
const response = await pengajuanAPI.create(formData);
```

**CATATAN:** Endpoint pengajuan menggunakan `multipart/form-data` untuk upload file!

### Option 2: Login sebagai Admin/Petugas

Jika memang ingin menggunakan endpoint surat-keterangan:
1. Login dengan akun admin atau petugas
2. Pastikan role di localStorage adalah "admin" atau "petugas"

---

## 📝 Credentials Default (Jika Ada)

Cek di dokumentasi atau database untuk credentials:

```javascript
// Admin
email: admin@example.com
password: admin123

// Petugas
email: petugas@example.com
password: petugas123

// User
email: user@example.com
password: user123
```

---

## 🎯 Action Items:

1. ✅ **Cek token di console** (Step 1)
2. ✅ **Login jika belum** (Step 3)
3. ✅ **Cek role user** (Step 4)
4. ✅ **Gunakan endpoint yang sesuai dengan role**

---

## 🚨 Jika Masih Error:

1. Cek backend logs untuk error detail
2. Pastikan backend berjalan di port 3000
3. Cek CORS settings di backend
4. Cek database connection
