# 📚 API Documentation - Sistem Surat Keterangan Hak Milik (SKHM)

## 🌐 Base URL
```
http://localhost:3000/api
```

## 📋 Table of Contents
- [Authentication](#authentication)
- [User Management](#user-management)
- [Document Types](#document-types)
- [Documents](#documents)
- [Pengajuan SKHM](#pengajuan-skhm)
- [Pemilik](#pemilik)
- [Surat Keterangan](#surat-keterangan)
- [Dashboard](#dashboard)

---

## 🔐 Authentication

### Database Connection Test
**GET** `/auth/conn`

Test koneksi database.

**Response:**
```json
{
  "success": true,
  "message": "Database connection successful"
}
```

---

### Register
**POST** `/auth/register`

Mendaftarkan user baru.

**Request Body:**
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Registrasi berhasil",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

---

### Login
**POST** `/auth/login`

Login user yang sudah terdaftar.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Login berhasil",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

---

### Verify Token
**POST** `/auth/verify`

Memverifikasi validitas token JWT.

**Request Body:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Token is valid",
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

---

### Refresh Token
**POST** `/auth/refresh`

Memperbarui token JWT yang sudah ada.

**Request Body:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Token refreshed successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### Logout
**POST** `/auth/logout`

Logout user (memerlukan authentication).

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "message": "Logout successful"
}
```

---

### Request Password Reset
**POST** `/auth/forgot-password`

Meminta reset password.

**Request Body:**
```json
{
  "email": "john@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Password reset instructions sent to email"
}
```

---

### Reset Password
**POST** `/auth/reset-password`

Reset password dengan token.

**Request Body:**
```json
{
  "token": "reset_token_here",
  "newPassword": "newpassword123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Password reset successful"
}
```

---

### Get Profile
**GET** `/auth/profile`

Mendapatkan profil user yang sedang login.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "role": "user",
    "is_active": 1,
    "created_at": "2024-01-01T00:00:00.000Z",
    "last_login": "2024-01-02T00:00:00.000Z"
  }
}
```

---

## 👥 User Management

### Get All Users (Admin Only)
**GET** `/auth/admin/users`

Mendapatkan daftar semua user dengan pagination dan filter.

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Query Parameters:**
- `page` (optional): Halaman (default: 1)
- `limit` (optional): Jumlah data per halaman (default: 10)
- `role` (optional): Filter berdasarkan role (admin/petugas/user)
- `is_active` (optional): Filter berdasarkan status aktif (true/false)

**Example:**
```
GET /auth/admin/users?page=1&limit=10&role=user&is_active=true
```

**Response:**
```json
{
  "success": true,
  "message": "Users retrieved successfully",
  "data": [
    {
      "id": 1,
      "username": "john_doe",
      "email": "john@example.com",
      "role": "user",
      "is_active": 1,
      "created_at": "2024-01-01T00:00:00.000Z",
      "last_login": "2024-01-02T00:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "pages": 5
  }
}
```

---

### Update User Status (Admin Only)
**PATCH** `/auth/admin/users/:id/status`

Mengaktifkan atau menonaktifkan user.

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Request Body:**
```json
{
  "is_active": true
}
```

**Response:**
```json
{
  "success": true,
  "message": "User berhasil diaktifkan",
  "data": {
    "id": 1,
    "is_active": true
  }
}
```

---

### Update User Role (Admin Only)
**PATCH** `/auth/admin/users/:id/role`

Mengubah role user.

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Request Body:**
```json
{
  "role": "petugas"
}
```

**Valid Roles:** `admin`, `petugas`, `user`

**Response:**
```json
{
  "success": true,
  "message": "Role user berhasil diubah",
  "data": {
    "id": 1,
    "role": "petugas"
  }
}
```

---

## 📄 Document Types

### Get All Document Types
**GET** `/requirements/document-types`

Mendapatkan semua jenis dokumen.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "message": "Document types retrieved successfully",
  "data": [
    {
      "id": 1,
      "nama_dokumen": "KTP",
      "deskripsi": "Kartu Tanda Penduduk",
      "is_required": 1,
      "created_at": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

### Create Document Type (Admin/Petugas Only)
**POST** `/requirements/document-types`

Membuat jenis dokumen baru.

**Headers:**
```
Authorization: Bearer <admin_or_petugas_token>
```

**Request Body:**
```json
{
  "nama_dokumen": "Sertifikat Tanah",
  "deskripsi": "Sertifikat kepemilikan tanah",
  "is_required": 1
}
```

**Response:**
```json
{
  "success": true,
  "message": "Document type created successfully",
  "data": {
    "id": 2,
    "nama_dokumen": "Sertifikat Tanah",
    "deskripsi": "Sertifikat kepemilikan tanah",
    "is_required": 1
  }
}
```

---

## 📑 Documents

### Get All Documents
**GET** `/requirements/documents`

Mendapatkan semua dokumen dengan pagination dan filter.

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `page` (optional): Halaman (default: 1)
- `limit` (optional): Jumlah data per halaman (default: 10)
- `jenis_dokumen_id` (optional): Filter berdasarkan jenis dokumen
- `status` (optional): Filter berdasarkan status (pending/approved/rejected)

**Response:**
```json
{
  "success": true,
  "message": "Documents retrieved successfully",
  "data": [
    {
      "id": 1,
      "jenis_dokumen_id": 1,
      "pemilik_id": 1,
      "nomor_dokumen": "DOC-001",
      "file_path": "uploads/file/123456.pdf",
      "file_name": "ktp.pdf",
      "file_size": 102400,
      "status": "pending",
      "nama_dokumen": "KTP",
      "nama_pemilik": "John Doe",
      "created_at": "2024-01-01T00:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "pages": 3
  }
}
```

---

### Get Document by ID
**GET** `/requirements/documents/:id`

Mendapatkan detail dokumen berdasarkan ID.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "message": "Document retrieved successfully",
  "data": {
    "id": 1,
    "jenis_dokumen_id": 1,
    "pemilik_id": 1,
    "nomor_dokumen": "DOC-001",
    "file_path": "uploads/file/123456.pdf",
    "file_name": "ktp.pdf",
    "file_size": 102400,
    "status": "pending",
    "nama_dokumen": "KTP",
    "nama_pemilik": "John Doe",
    "created_at": "2024-01-01T00:00:00.000Z"
  }
}
```

---

### Create Document
**POST** `/requirements/documents`

Upload dan membuat dokumen baru.

**Headers:**
```
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

**Form Data:**
- `file`: File dokumen (JPG, PNG, PDF, max 5MB)
- `jenis_dokumen_id`: ID jenis dokumen
- `pemilik_id`: ID pemilik
- `nomor_dokumen` (optional): Nomor dokumen

**Response:**
```json
{
  "success": true,
  "message": "Document created successfully",
  "data": {
    "id": 1,
    "jenis_dokumen_id": 1,
    "pemilik_id": 1,
    "nomor_dokumen": "DOC-001",
    "file_path": "uploads/file/123456.pdf",
    "file_name": "ktp.pdf",
    "file_size": 102400
  }
}
```

---

### Update Document Status (Admin/Petugas Only)
**PATCH** `/requirements/documents/:id/status`

Mengubah status dokumen.

**Headers:**
```
Authorization: Bearer <admin_or_petugas_token>
```

**Request Body:**
```json
{
  "status": "approved",
  "catatan": "Dokumen telah diverifikasi"
}
```

**Valid Status:** `pending`, `approved`, `rejected`

**Response:**
```json
{
  "success": true,
  "message": "Document status updated successfully",
  "data": {
    "id": 1,
    "status": "approved",
    "catatan": "Dokumen telah diverifikasi"
  }
}
```

---

## 📝 Pengajuan SKHM

### Get All Pengajuan SKHM
**GET** `/requirements/pengajuan`

Mendapatkan semua pengajuan SKHM dengan pagination dan filter.

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `page` (optional): Halaman (default: 1)
- `limit` (optional): Jumlah data per halaman (default: 10)
- `status` (optional): Filter berdasarkan status (pending/processing/approved/rejected)

**Response:**
```json
{
  "success": true,
  "message": "Pengajuan SKHM retrieved successfully",
  "data": [
    {
      "id": 1,
      "pemilik_id": 1,
      "keterangan": "Pengajuan SKHM untuk tanah di Jl. Merdeka",
      "dokumen_pendukung": "{...}",
      "status": "pending",
      "nama_pemilik": "John Doe",
      "email_pemilik": "john@example.com",
      "created_at": "2024-01-01T00:00:00.000Z",
      "updated_at": "2024-01-01T00:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 15,
    "pages": 2
  }
}
```

---

### Create Pengajuan SKHM
**POST** `/requirements/pengajuan`

Membuat pengajuan SKHM baru dengan upload dokumen.

**Headers:**
```
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

**Form Data:**
- `pemilik_id`: ID pemilik
- `keterangan` (optional): Keterangan pengajuan
- `ktp`: File KTP (JPG, PNG, PDF, max 5MB)
- `sertifikat`: File Sertifikat (JPG, PNG, PDF, max 5MB)
- `surat_keterangan`: File Surat Keterangan (JPG, PNG, PDF, max 5MB)
- `dokumen_pendukung[]`: File dokumen pendukung (max 5 files)

**Response:**
```json
{
  "success": true,
  "message": "Pengajuan SKHM created successfully",
  "data": {
    "id": 1,
    "pemilik_id": 1,
    "keterangan": "Pengajuan SKHM untuk tanah di Jl. Merdeka",
    "status": "pending"
  }
}
```

---

### Update Pengajuan Status (Admin/Petugas Only)
**PATCH** `/requirements/pengajuan/:id/status`

Mengubah status pengajuan SKHM.

**Headers:**
```
Authorization: Bearer <admin_or_petugas_token>
```

**Request Body:**
```json
{
  "status": "approved",
  "catatan": "Pengajuan telah disetujui"
}
```

**Valid Status:** `pending`, `processing`, `approved`, `rejected`

**Response:**
```json
{
  "success": true,
  "message": "Pengajuan status updated successfully",
  "data": {
    "id": 1,
    "status": "approved",
    "catatan": "Pengajuan telah disetujui"
  }
}
```

---

### Get Track Status Options
**GET** `/requirements/track-status`

Mendapatkan daftar opsi status tracking.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "message": "Track status options retrieved successfully",
  "data": [
    { "value": "pending", "label": "Pending" },
    { "value": "processing", "label": "Processing" },
    { "value": "approved", "label": "Approved" },
    { "value": "rejected", "label": "Rejected" }
  ]
}
```

---

## 👤 Pemilik

### Get All Pemilik
**GET** `/requirements/pemilik`

Mendapatkan semua data pemilik dengan pagination.

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `page` (optional): Halaman (default: 1)
- `limit` (optional): Jumlah data per halaman (default: 10)

**Response:**
```json
{
  "success": true,
  "message": "Pemilik retrieved successfully",
  "data": [
    {
      "id": 1,
      "nama": "John Doe",
      "email": "john@example.com",
      "no_telp": "081234567890",
      "alamat": "Jl. Merdeka No. 123",
      "no_ktp": "3201234567890123",
      "created_at": "2024-01-01T00:00:00.000Z",
      "updated_at": "2024-01-01T00:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 30,
    "pages": 3
  }
}
```

---

### Create Pemilik
**POST** `/requirements/pemilik`

Membuat data pemilik baru.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "nama": "John Doe",
  "email": "john@example.com",
  "no_telp": "081234567890",
  "alamat": "Jl. Merdeka No. 123",
  "no_ktp": "3201234567890123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Pemilik created successfully",
  "data": {
    "id": 1,
    "nama": "John Doe",
    "email": "john@example.com",
    "no_telp": "081234567890",
    "alamat": "Jl. Merdeka No. 123",
    "no_ktp": "3201234567890123"
  }
}
```

---

## 📜 Surat Keterangan

### Get All Surat Keterangan
**GET** `/requirements/surat-keterangan`

Mendapatkan semua surat keterangan dengan pagination dan filter.

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `page` (optional): Halaman (default: 1)
- `limit` (optional): Jumlah data per halaman (default: 10)
- `status` (optional): Filter berdasarkan status

**Response:**
```json
{
  "success": true,
  "message": "Surat keterangan berhasil diambil",
  "data": [
    {
      "id": 1,
      "pemilik_id": 1,
      "no_surat": "SK-001/2024",
      "tanggal_surat": "2024-01-01",
      "lokasi_tanah": "Jl. Merdeka No. 123",
      "luas_tanah": "500 m2",
      "status_tanah": "Hak Milik",
      "keterangan": "Tanah kosong",
      "status": "active",
      "nama_pemilik": "John Doe",
      "email_pemilik": "john@example.com",
      "created_at": "2024-01-01T00:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 20,
    "pages": 2
  }
}
```

---

### Create Surat Keterangan (Admin/Petugas Only)
**POST** `/requirements/surat-keterangan`

Membuat surat keterangan baru.

**Headers:**
```
Authorization: Bearer <admin_or_petugas_token>
```

**Request Body:**
```json
{
  "pemilik_id": 1,
  "no_surat": "SK-001/2024",
  "tanggal_surat": "2024-01-01",
  "lokasi_tanah": "Jl. Merdeka No. 123",
  "luas_tanah": "500 m2",
  "status_tanah": "Hak Milik",
  "keterangan": "Tanah kosong",
  "status": "active"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Surat keterangan berhasil dibuat",
  "data": {
    "id": 1,
    "pemilik_id": 1,
    "no_surat": "SK-001/2024",
    "tanggal_surat": "2024-01-01",
    "lokasi_tanah": "Jl. Merdeka No. 123",
    "luas_tanah": "500 m2",
    "status_tanah": "Hak Milik",
    "keterangan": "Tanah kosong",
    "status": "active"
  }
}
```

---

## 📊 Dashboard

### Get Dashboard Statistics (Admin/Petugas Only)
**GET** `/requirements/dashboard/stats`

Mendapatkan statistik dashboard untuk admin/petugas.

**Headers:**
```
Authorization: Bearer <admin_or_petugas_token>
```

**Response:**
```json
{
  "success": true,
  "message": "Dashboard statistics berhasil diambil",
  "data": {
    "counts": {
      "users": 50,
      "pemilik": 30,
      "pengajuan": 45,
      "surat_keterangan": 20,
      "dokumen": 150
    },
    "pengajuanByStatus": [
      { "status": "pending", "count": 10 },
      { "status": "processing", "count": 15 },
      { "status": "approved", "count": 18 },
      { "status": "rejected", "count": 2 }
    ],
    "recentPengajuan": [
      {
        "id": 1,
        "pemilik_id": 1,
        "status": "pending",
        "nama_pemilik": "John Doe",
        "created_at": "2024-01-01T00:00:00.000Z"
      }
    ]
  }
}
```

---

## 🔒 Authentication & Authorization

### Token-based Authentication
Sebagian besar endpoint memerlukan authentication menggunakan JWT token. Token harus disertakan dalam header request:

```
Authorization: Bearer <your_jwt_token>
```

### User Roles
Sistem memiliki 3 role:
- **admin**: Akses penuh ke semua fitur
- **petugas**: Akses untuk mengelola pengajuan dan dokumen
- **user**: Akses terbatas untuk melihat dan membuat pengajuan sendiri

### Protected Routes
Beberapa endpoint hanya bisa diakses oleh role tertentu:
- **Admin Only**: User management, dashboard stats
- **Admin/Petugas**: Document approval, pengajuan approval, create surat keterangan
- **Authenticated Users**: Semua endpoint lainnya

---

## 📤 File Upload

### Supported File Types
- **Images**: JPG, JPEG, PNG
- **Documents**: PDF

### File Size Limit
- Maximum: **5 MB** per file

### Upload Endpoints
- `/requirements/documents` - Single file upload
- `/requirements/pengajuan` - Multiple files upload

### File Storage
Uploaded files disimpan di folder `uploads/` dan dapat diakses melalui:
```
http://localhost:3000/uploads/<fieldname>/<filename>
```

---

## ⚠️ Error Responses

### Standard Error Format
```json
{
  "success": false,
  "message": "Error message here",
  "error": "Detailed error (in development mode)"
}
```

### Common HTTP Status Codes
- **200**: Success
- **201**: Created
- **400**: Bad Request (validation error)
- **401**: Unauthorized (invalid/missing token)
- **403**: Forbidden (insufficient permissions)
- **404**: Not Found
- **500**: Internal Server Error

---

## 🧪 Testing with Postman/Thunder Client

### Example: Login Request
```bash
POST http://localhost:3000/api/auth/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "admin123"
}
```

### Example: Get Documents (with auth)
```bash
GET http://localhost:3000/api/requirements/documents?page=1&limit=10
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Example: Upload Document
```bash
POST http://localhost:3000/api/requirements/documents
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: multipart/form-data

file: [select file]
jenis_dokumen_id: 1
pemilik_id: 1
nomor_dokumen: DOC-001
```

---

## 📝 Notes

1. Semua response menggunakan format JSON
2. Timestamp menggunakan format ISO 8601
3. Pagination dimulai dari page 1
4. Default limit pagination adalah 10 items
5. Token JWT expired setelah 8 jam (configurable di .env)

---

## 🔗 Related Files
- **Routes**: `/routes/auth.js`, `/routes/requirements.js`
- **Controllers**: `/controllers/authController.js`, `/controllers/requirementController.js`
- **Middleware**: `/middleware/auth.js`, `/middleware/upload.js`
- **Config**: `/config/database.js`, `.env`

---

**Last Updated**: 2024-12-02
**Version**: 1.0.0
