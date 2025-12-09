# 🚀 Panduan Implementasi API - Sistem SKHM

## ✅ Yang Sudah Diimplementasikan

### 1. **API Service Layer** (`src/services/api.js`)
- ✅ Axios instance dengan interceptors
- ✅ Automatic token injection ke semua request
- ✅ Auto-redirect ke login jika token expired (401)
- ✅ Semua endpoint API dari dokumentasi:
  - Authentication (login, register, verify, refresh, logout, forgot password)
  - User Management (admin only)
  - Document Types
  - Documents (dengan file upload)
  - Pemilik (CRUD lengkap)
  - Pengajuan SKHM (dengan multiple files)
  - Surat Keterangan
  - Dashboard Statistics

### 2. **Updated Components**

#### ✅ **LoginRegister.jsx**
- Login menggunakan email (bukan username)
- Register dengan username + email
- API call ke `/api/auth/login` dan `/api/auth/register`
- Token disimpan di localStorage
- Error handling dengan pesan yang jelas
- Loading state saat proses authentication

#### ✅ **Pemilik.jsx**
- Fetch data dari API dengan pagination
- Create, Update, Delete menggunakan API
- Loading states
- Error handling
- Auto-refresh setelah CRUD operations

#### ✅ **PengajuanSKHM.jsx**
- Fetch data dari API dengan pagination
- Create, Update, Delete menggunakan API
- Loading states
- Error handling
- Auto-refresh setelah CRUD operations

#### ✅ **AdminHome.jsx**
- Dashboard dengan statistik real-time dari API
- Menampilkan:
  - Total Users, Pemilik, Pengajuan, Surat Keterangan
  - Breakdown pengajuan by status
  - 5 pengajuan terbaru
- Beautiful gradient cards
- Auto-refresh statistics

### 3. **Environment Configuration**
- ✅ `.env` file dengan `VITE_API_URL`
- ✅ Axios base URL dari environment variable

---

## 📋 Langkah-Langkah Selanjutnya

### **Step 1: Install Dependencies**
```bash
cd c:\Users\UTARI\OneDrive\ドキュメント\Utari\SMT_7\Enterprise Application Security\skhm
npm install axios
```

### **Step 2: Pastikan Backend API Berjalan**
Backend API harus berjalan di `http://localhost:3000/api`

Jika belum ada, pastikan:
1. MySQL server running
2. Database `skhm_db` sudah dibuat
3. Backend server running di port 3000

### **Step 3: Test Login**
1. Jalankan frontend: `npm run dev`
2. Buka browser: `http://localhost:5173`
3. Login dengan kredensial default (dari backend):
   - **Email**: `admin@skhm.com`
   - **Password**: `admin123`
   - **Role**: Admin

### **Step 4: Komponen Yang Masih Perlu Diupdate**

Komponen berikut masih menggunakan localStorage dan perlu diupdate:

#### 🔄 **Dokumen.jsx**
- Perlu update untuk file upload
- Gunakan `documentAPI.create()` dengan FormData
- Implementasi preview file sebelum upload

#### 🔄 **JenisDokumen.jsx**
- Saat ini hanya placeholder
- Implementasi CRUD lengkap dengan `documentTypeAPI`

#### 🔄 **SuratKeterangan.jsx**
- Update untuk menggunakan `suratKeteranganAPI`
- Implementasi CRUD lengkap

#### 🔄 **TrackStatus.jsx**
- Update untuk menggunakan `pengajuanAPI.getTrackStatusOptions()`
- Implementasi tracking dengan status real-time

#### 🔄 **Setting.jsx**
- Update profile menggunakan `authAPI.getProfile()`
- Change password functionality
- User management (jika admin)

#### 🔄 **User Pages** (Beranda, Publikasi, dll)
- Update untuk menggunakan API
- Implementasi form pengajuan SKHM untuk user

---

## 🔐 Authentication Flow

```
1. User login → POST /api/auth/login
2. Backend return { token, user }
3. Token disimpan di localStorage
4. Setiap request → Header: "Authorization: Bearer <token>"
5. Token expired → Auto redirect ke /login
```

---

## 📁 File Upload Flow

```javascript
// Example: Upload dokumen
const formData = new FormData();
formData.append('file', fileInput.files[0]);
formData.append('jenis_dokumen_id', '1');
formData.append('pemilik_id', '1');
formData.append('nomor_dokumen', 'DOC-001');

await documentAPI.create(formData);
```

---

## 🎯 API Endpoints Yang Tersedia

### **Authentication**
- `POST /api/auth/register` - Register user baru
- `POST /api/auth/login` - Login
- `POST /api/auth/verify` - Verify token
- `POST /api/auth/refresh` - Refresh token
- `POST /api/auth/logout` - Logout
- `POST /api/auth/forgot-password` - Request reset password
- `POST /api/auth/reset-password` - Reset password
- `GET /api/auth/profile` - Get user profile

### **User Management (Admin Only)**
- `GET /api/auth/admin/users` - Get all users
- `PATCH /api/auth/admin/users/:id/status` - Update user status
- `PATCH /api/auth/admin/users/:id/role` - Update user role

### **Pemilik**
- `GET /api/requirements/pemilik` - Get all (with pagination)
- `GET /api/requirements/pemilik/:id` - Get by ID
- `POST /api/requirements/pemilik` - Create
- `PUT /api/requirements/pemilik/:id` - Update
- `DELETE /api/requirements/pemilik/:id` - Delete

### **Pengajuan SKHM**
- `GET /api/requirements/pengajuan` - Get all (with pagination)
- `GET /api/requirements/pengajuan/:id` - Get by ID
- `POST /api/requirements/pengajuan` - Create (with files)
- `PATCH /api/requirements/pengajuan/:id/status` - Update status
- `DELETE /api/requirements/pengajuan/:id` - Delete

### **Documents**
- `GET /api/requirements/documents` - Get all (with pagination)
- `GET /api/requirements/documents/:id` - Get by ID
- `POST /api/requirements/documents` - Upload document
- `PATCH /api/requirements/documents/:id/status` - Update status
- `DELETE /api/requirements/documents/:id` - Delete

### **Document Types**
- `GET /api/requirements/document-types` - Get all
- `POST /api/requirements/document-types` - Create
- `PUT /api/requirements/document-types/:id` - Update
- `DELETE /api/requirements/document-types/:id` - Delete

### **Surat Keterangan**
- `GET /api/requirements/surat-keterangan` - Get all
- `GET /api/requirements/surat-keterangan/:id` - Get by ID
- `POST /api/requirements/surat-keterangan` - Create
- `PUT /api/requirements/surat-keterangan/:id` - Update
- `DELETE /api/requirements/surat-keterangan/:id` - Delete

### **Dashboard**
- `GET /api/requirements/dashboard/stats` - Get statistics

---

## 🐛 Troubleshooting

### **Error: Network Error**
- Pastikan backend API running
- Check CORS configuration di backend
- Verify `VITE_API_URL` di `.env`

### **Error: 401 Unauthorized**
- Token expired atau invalid
- Login ulang
- Check token di localStorage

### **Error: 403 Forbidden**
- User tidak punya permission
- Check role user (admin/petugas/user)

### **Error: 500 Internal Server Error**
- Check backend logs
- Verify database connection
- Check request payload

---

## 📝 Next Steps - Priority Order

1. **HIGH PRIORITY**
   - [ ] Update Dokumen.jsx untuk file upload
   - [ ] Update Setting.jsx untuk user profile
   - [ ] Test semua CRUD operations
   - [ ] Implement error boundaries

2. **MEDIUM PRIORITY**
   - [ ] Update JenisDokumen.jsx
   - [ ] Update SuratKeterangan.jsx
   - [ ] Update TrackStatus.jsx
   - [ ] Add toast notifications (react-hot-toast)

3. **LOW PRIORITY**
   - [ ] Update User pages
   - [ ] Add loading skeletons
   - [ ] Implement search & filters
   - [ ] Add pagination controls

---

## 🎨 UI Improvements Suggestions

1. **Toast Notifications** (instead of alert())
   ```bash
   npm install react-hot-toast
   ```

2. **Loading Skeletons**
   ```bash
   npm install react-loading-skeleton
   ```

3. **Better Modals**
   ```bash
   npm install @headlessui/react
   ```

---

## 📚 Resources

- **API Documentation**: `dokumentasi api.md`
- **Analysis Document**: `analisis_implementasi_api.md`
- **API Service**: `src/services/api.js`

---

**Last Updated**: 2024-12-02
**Status**: Phase 1 Complete ✅
**Next Phase**: File Upload & Remaining Components
