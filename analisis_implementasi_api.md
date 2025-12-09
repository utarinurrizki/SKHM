# 📊 Analisis Implementasi API untuk Sistem SKHM

## 🔍 Executive Summary

Sistem SKHM saat ini adalah **aplikasi frontend-only** yang menggunakan:
- **React + Vite** untuk frontend
- **LocalStorage** untuk penyimpanan data
- **State Management** berbasis React hooks
- **Tidak ada backend server** atau database

API yang terdokumentasi adalah **REST API berbasis Node.js/Express** dengan:
- **JWT Authentication**
- **MySQL Database**
- **File Upload** capabilities
- **Role-based Access Control (RBAC)**

---

## 🎯 Gap Analysis: Sistem Saat Ini vs API yang Didokumentasikan

### 1. **Authentication & Authorization**

#### ❌ **Kondisi Saat Ini:**
```javascript
// LoginRegister.jsx - Line 17-31
if (isRegister) {
  const key = `auth:${form.username}:${form.role}`;
  localStorage.setItem(key, JSON.stringify(form));
  alert("Registrasi berhasil! Silakan login.");
} else {
  const compositeKey = `auth:${form.username}:${form.role}`;
  const data = JSON.parse(localStorage.getItem(compositeKey));
  if (data && data.password === form.password && data.role === form.role) {
    saveAuthData(data);
    navigate(data.role === "admin" ? "/admin" : "/user");
  }
}
```

**Masalah:**
- ❌ Password disimpan **plain text** di localStorage
- ❌ Tidak ada enkripsi
- ❌ Tidak ada token expiration
- ❌ Tidak ada server-side validation
- ❌ Rentan terhadap XSS attacks
- ❌ Tidak ada email field untuk login

#### ✅ **API yang Didokumentasikan:**
```json
POST /api/auth/login
{
  "email": "john@example.com",
  "password": "password123"
}

Response:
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

**Keuntungan:**
- ✅ JWT token-based authentication
- ✅ Password di-hash di server (bcrypt)
- ✅ Token expiration (8 jam)
- ✅ Server-side validation
- ✅ Refresh token mechanism
- ✅ Forgot password & reset password

---

### 2. **Data Management**

#### ❌ **Kondisi Saat Ini:**

**Pemilik Management (Pemilik.jsx):**
```javascript
const [items, setItems] = useState([
  {
    id: 1,
    nik: "3201234567890001",
    nama_lengkap: "Budi Santoso",
    // ... data hardcoded
  }
]);

// Data hanya di memory, hilang saat refresh
```

**Masalah:**
- ❌ Data **tidak persisten** (hilang saat refresh)
- ❌ Tidak ada database
- ❌ Tidak ada backup
- ❌ Tidak ada data validation di server
- ❌ Tidak ada relational integrity
- ❌ Tidak ada audit trail

#### ✅ **API yang Didokumentasikan:**

**Database Schema (Implied):**
```sql
-- users table
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(255) UNIQUE,
  email VARCHAR(255) UNIQUE,
  password VARCHAR(255), -- hashed
  role ENUM('admin', 'petugas', 'user'),
  is_active BOOLEAN DEFAULT 1,
  created_at TIMESTAMP,
  last_login TIMESTAMP
);

-- pemilik table
CREATE TABLE pemilik (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT,
  nik VARCHAR(20) UNIQUE,
  nama_lengkap VARCHAR(255),
  tempat_lahir VARCHAR(100),
  tanggal_lahir DATE,
  -- ... 20+ fields
  created_at TIMESTAMP,
  updated_at TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- pengajuan_skhm table
CREATE TABLE pengajuan_skhm (
  id INT PRIMARY KEY AUTO_INCREMENT,
  pemilik_id INT,
  keterangan TEXT,
  dokumen_pendukung JSON,
  status ENUM('pending', 'processing', 'approved', 'rejected'),
  created_at TIMESTAMP,
  updated_at TIMESTAMP,
  FOREIGN KEY (pemilik_id) REFERENCES pemilik(id)
);
```

**Keuntungan:**
- ✅ Data persisten di MySQL
- ✅ Relational integrity dengan foreign keys
- ✅ Timestamps untuk audit trail
- ✅ Pagination support
- ✅ Advanced filtering
- ✅ Transaction support

---

### 3. **File Upload & Document Management**

#### ❌ **Kondisi Saat Ini:**
```javascript
// Tidak ada file upload functionality sama sekali
// Dokumen.jsx hanya menampilkan data mock
```

**Masalah:**
- ❌ Tidak ada file upload
- ❌ Tidak ada file storage
- ❌ Tidak ada document verification
- ❌ Tidak ada file type validation
- ❌ Tidak ada file size limits

#### ✅ **API yang Didokumentasikan:**

```javascript
POST /api/requirements/documents
Content-Type: multipart/form-data

Form Data:
- file: File (JPG, PNG, PDF, max 5MB)
- jenis_dokumen_id: 1
- pemilik_id: 1
- nomor_dokumen: "DOC-001"

Response:
{
  "success": true,
  "message": "Document created successfully",
  "data": {
    "id": 1,
    "file_path": "uploads/file/123456.pdf",
    "file_name": "ktp.pdf",
    "file_size": 102400
  }
}
```

**Keuntungan:**
- ✅ Multer middleware untuk file upload
- ✅ File type validation (JPG, PNG, PDF)
- ✅ File size limit (5MB)
- ✅ Secure file storage
- ✅ Document status tracking (pending/approved/rejected)
- ✅ Multiple file upload support

---

### 4. **User Management & RBAC**

#### ❌ **Kondisi Saat Ini:**
```javascript
// App.jsx - Line 48-52
auth && auth.role === "admin" ? (
  <AdminLayout />
) : (
  <Navigate to="/login" replace />
)
```

**Masalah:**
- ❌ Client-side only role check (dapat di-bypass)
- ❌ Tidak ada user management
- ❌ Tidak ada permission granularity
- ❌ Tidak ada user activation/deactivation
- ❌ Tidak ada user audit log

#### ✅ **API yang Didokumentasikan:**

```javascript
// Middleware auth.js
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Unauthorized' });
  
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(401).json({ message: 'Invalid token' });
    req.user = decoded;
    next();
  });
};

const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    next();
  };
};
```

**Endpoints:**
- `GET /api/auth/admin/users` - Get all users (Admin only)
- `PATCH /api/auth/admin/users/:id/status` - Activate/deactivate user
- `PATCH /api/auth/admin/users/:id/role` - Change user role

**Keuntungan:**
- ✅ Server-side role verification
- ✅ Middleware-based authorization
- ✅ User management dashboard
- ✅ User activation/deactivation
- ✅ Role modification
- ✅ Last login tracking

---

### 5. **Dashboard & Statistics**

#### ❌ **Kondisi Saat Ini:**
```javascript
// AdminHome.jsx - Hanya static content
<p className="text-sm text-gray-600 mt-1">
  Ringkasan singkat modul {t}.
</p>
```

**Masalah:**
- ❌ Tidak ada real statistics
- ❌ Tidak ada data aggregation
- ❌ Tidak ada charts/graphs
- ❌ Tidak ada real-time updates

#### ✅ **API yang Didokumentasikan:**

```javascript
GET /api/requirements/dashboard/stats

Response:
{
  "success": true,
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
    "recentPengajuan": [...]
  }
}
```

**Keuntungan:**
- ✅ Real-time statistics
- ✅ Data aggregation by status
- ✅ Recent activity tracking
- ✅ Performance metrics

---

## 🏗️ Arsitektur Implementasi yang Direkomendasikan

### **Current Architecture:**
```
┌─────────────────┐
│   React App     │
│  (Frontend)     │
│                 │
│  localStorage   │ ← Data Storage (Not Persistent)
└─────────────────┘
```

### **Recommended Architecture (dengan API):**
```
┌─────────────────┐      HTTP/REST      ┌─────────────────┐
│   React App     │ ←─────────────────→ │  Express.js     │
│  (Frontend)     │      JWT Token      │   (Backend)     │
│                 │                     │                 │
│  - UI/UX        │                     │  - Auth         │
│  - Routing      │                     │  - Business     │
│  - State Mgmt   │                     │    Logic        │
└─────────────────┘                     │  - Validation   │
                                        │  - File Upload  │
                                        └────────┬────────┘
                                                 │
                                                 ▼
                                        ┌─────────────────┐
                                        │  MySQL Database │
                                        │                 │
                                        │  - users        │
                                        │  - pemilik      │
                                        │  - pengajuan    │
                                        │  - dokumen      │
                                        │  - surat        │
                                        └─────────────────┘
```

---

## 📋 Roadmap Implementasi

### **Phase 1: Backend Setup (Week 1-2)**
1. ✅ Setup Node.js + Express server
2. ✅ Setup MySQL database
3. ✅ Create database schema & migrations
4. ✅ Implement authentication endpoints
   - `/api/auth/register`
   - `/api/auth/login`
   - `/api/auth/verify`
   - `/api/auth/logout`
5. ✅ Implement JWT middleware
6. ✅ Setup environment variables (.env)

### **Phase 2: Core API Development (Week 3-4)**
1. ✅ Implement User Management API
   - GET `/api/auth/admin/users`
   - PATCH `/api/auth/admin/users/:id/status`
   - PATCH `/api/auth/admin/users/:id/role`
2. ✅ Implement Pemilik API
   - GET `/api/requirements/pemilik`
   - POST `/api/requirements/pemilik`
   - PUT `/api/requirements/pemilik/:id`
   - DELETE `/api/requirements/pemilik/:id`
3. ✅ Implement Document Types API
4. ✅ Setup file upload middleware (Multer)

### **Phase 3: Document & Pengajuan API (Week 5-6)**
1. ✅ Implement Documents API
   - GET `/api/requirements/documents`
   - POST `/api/requirements/documents` (with file upload)
   - PATCH `/api/requirements/documents/:id/status`
2. ✅ Implement Pengajuan SKHM API
   - GET `/api/requirements/pengajuan`
   - POST `/api/requirements/pengajuan` (with multiple files)
   - PATCH `/api/requirements/pengajuan/:id/status`
3. ✅ Implement Surat Keterangan API

### **Phase 4: Frontend Integration (Week 7-8)**
1. ✅ Create API service layer (`src/services/api.js`)
2. ✅ Implement axios interceptors for JWT
3. ✅ Update LoginRegister.jsx to use API
4. ✅ Update Pemilik.jsx to use API
5. ✅ Update PengajuanSKHM.jsx to use API
6. ✅ Implement file upload UI
7. ✅ Update Dashboard with real statistics

### **Phase 5: Advanced Features (Week 9-10)**
1. ✅ Implement pagination
2. ✅ Implement advanced filtering
3. ✅ Implement search functionality
4. ✅ Add loading states & error handling
5. ✅ Implement toast notifications
6. ✅ Add form validation

### **Phase 6: Security & Testing (Week 11-12)**
1. ✅ Implement rate limiting
2. ✅ Add input sanitization
3. ✅ Implement CORS properly
4. ✅ Add API documentation (Swagger)
5. ✅ Write unit tests
6. ✅ Write integration tests
7. ✅ Security audit

---

## 🔐 Security Improvements

### **Current Security Issues:**
1. ❌ **Plain text passwords** in localStorage
2. ❌ **No HTTPS** enforcement
3. ❌ **No CSRF protection**
4. ❌ **No XSS protection**
5. ❌ **No SQL injection protection** (karena tidak ada SQL)
6. ❌ **No rate limiting**
7. ❌ **Client-side only validation**

### **API Security Features:**
1. ✅ **Bcrypt password hashing** (10 rounds)
2. ✅ **JWT tokens** with expiration
3. ✅ **HTTP-only cookies** option
4. ✅ **CORS configuration**
5. ✅ **Helmet.js** for security headers
6. ✅ **Express-validator** for input validation
7. ✅ **SQL injection protection** (parameterized queries)
8. ✅ **File upload validation** (type, size)
9. ✅ **Rate limiting** (express-rate-limit)
10. ✅ **XSS protection** (sanitization)

---

## 💾 Database Schema Changes Required

### **New Tables Needed:**

```sql
-- 1. users (sudah ada di API)
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'petugas', 'user') DEFAULT 'user',
  is_active BOOLEAN DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  last_login TIMESTAMP NULL
);

-- 2. pemilik (perlu disesuaikan dengan form saat ini)
CREATE TABLE pemilik (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NULL,
  nik VARCHAR(20) UNIQUE NOT NULL,
  nama_lengkap VARCHAR(255) NOT NULL,
  tempat_lahir VARCHAR(100) NOT NULL,
  tanggal_lahir DATE NOT NULL,
  jenis_kelamin ENUM('L', 'P') NOT NULL,
  alamat TEXT NOT NULL,
  rt VARCHAR(10) NOT NULL,
  rw VARCHAR(10) NOT NULL,
  kelurahan VARCHAR(100) NOT NULL,
  kecamatan VARCHAR(100) NOT NULL,
  kabupaten VARCHAR(100) NOT NULL,
  provinsi VARCHAR(100) NOT NULL,
  agama VARCHAR(50) NOT NULL,
  status_perkawinan ENUM('Belum Menikah', 'Menikah', 'Cerai Hidup', 'Cerai Mati'),
  pekerjaan VARCHAR(100) NOT NULL,
  no_telepon VARCHAR(20) NOT NULL,
  email VARCHAR(255) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- 3. jenis_dokumen
CREATE TABLE jenis_dokumen (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nama_dokumen VARCHAR(255) NOT NULL,
  deskripsi TEXT,
  is_required BOOLEAN DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. dokumen
CREATE TABLE dokumen (
  id INT PRIMARY KEY AUTO_INCREMENT,
  jenis_dokumen_id INT NOT NULL,
  pemilik_id INT NOT NULL,
  nomor_dokumen VARCHAR(100),
  file_path VARCHAR(500) NOT NULL,
  file_name VARCHAR(255) NOT NULL,
  file_size INT NOT NULL,
  status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
  catatan TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (jenis_dokumen_id) REFERENCES jenis_dokumen(id),
  FOREIGN KEY (pemilik_id) REFERENCES pemilik(id) ON DELETE CASCADE
);

-- 5. pengajuan_skhm
CREATE TABLE pengajuan_skhm (
  id INT PRIMARY KEY AUTO_INCREMENT,
  pemilik_id INT NOT NULL,
  no_pengajuan VARCHAR(100) UNIQUE NOT NULL,
  tanggal_pengajuan DATE NOT NULL,
  status ENUM('draft', 'verifikasi', 'revisi', 'disetujui', 'ditolak', 'selesai') DEFAULT 'draft',
  keterangan TEXT,
  lokasi_tanah TEXT NOT NULL,
  luas_tanah DECIMAL(10,2) NOT NULL,
  batas_utara VARCHAR(255) NOT NULL,
  batas_timur VARCHAR(255) NOT NULL,
  batas_selatan VARCHAR(255) NOT NULL,
  batas_barat VARCHAR(255) NOT NULL,
  status_tanah ENUM('HM', 'HGB', 'HP', 'HGU', 'lainnya') NOT NULL,
  no_sertifikat VARCHAR(100),
  tanggal_terbit_sertifikat DATE,
  dokumen_pendukung JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (pemilik_id) REFERENCES pemilik(id) ON DELETE CASCADE
);

-- 6. surat_keterangan
CREATE TABLE surat_keterangan (
  id INT PRIMARY KEY AUTO_INCREMENT,
  pemilik_id INT NOT NULL,
  pengajuan_id INT,
  no_surat VARCHAR(100) UNIQUE NOT NULL,
  tanggal_surat DATE NOT NULL,
  lokasi_tanah TEXT NOT NULL,
  luas_tanah VARCHAR(50) NOT NULL,
  status_tanah VARCHAR(50) NOT NULL,
  keterangan TEXT,
  status ENUM('active', 'expired', 'revoked') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (pemilik_id) REFERENCES pemilik(id) ON DELETE CASCADE,
  FOREIGN KEY (pengajuan_id) REFERENCES pengajuan_skhm(id) ON DELETE SET NULL
);

-- 7. password_resets (untuk forgot password)
CREATE TABLE password_resets (
  id INT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(255) NOT NULL,
  token VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  expires_at TIMESTAMP NOT NULL,
  used BOOLEAN DEFAULT 0
);

-- 8. audit_log (untuk tracking perubahan)
CREATE TABLE audit_log (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT,
  action VARCHAR(100) NOT NULL,
  table_name VARCHAR(100) NOT NULL,
  record_id INT,
  old_values JSON,
  new_values JSON,
  ip_address VARCHAR(50),
  user_agent TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);
```

---

## 🔄 Migration Strategy

### **Option 1: Big Bang Migration**
- Develop entire backend
- Switch frontend all at once
- **Pros:** Clean cut, no dual maintenance
- **Cons:** High risk, long development time

### **Option 2: Gradual Migration (RECOMMENDED)**
- Implement backend module by module
- Frontend uses API when available, localStorage as fallback
- **Pros:** Lower risk, incremental value
- **Cons:** Temporary code complexity

**Recommended Approach:**
```javascript
// src/services/api.js
const USE_API = import.meta.env.VITE_USE_API === 'true';

export const getPemilik = async () => {
  if (USE_API) {
    // Call API
    const response = await axios.get('/api/requirements/pemilik');
    return response.data;
  } else {
    // Use localStorage
    return JSON.parse(localStorage.getItem('pemilik') || '[]');
  }
};
```

---

## 📊 Effort Estimation

| Phase | Tasks | Estimated Time | Priority |
|-------|-------|----------------|----------|
| Backend Setup | Server, DB, Auth | 2 weeks | HIGH |
| Core APIs | Pemilik, Dokumen, Pengajuan | 2 weeks | HIGH |
| File Upload | Multer, Storage | 1 week | HIGH |
| Frontend Integration | Update all pages | 2 weeks | HIGH |
| Advanced Features | Pagination, Search, Filter | 1 week | MEDIUM |
| Security & Testing | Security audit, Tests | 2 weeks | HIGH |
| Documentation | API docs, User guide | 1 week | MEDIUM |
| **TOTAL** | | **11 weeks** | |

---

## 🎯 Key Benefits of Implementing API

### **1. Security**
- ✅ Proper authentication & authorization
- ✅ Password hashing
- ✅ Server-side validation
- ✅ Protection against common attacks

### **2. Data Persistence**
- ✅ Data survives browser refresh
- ✅ Centralized data storage
- ✅ Backup & recovery capabilities
- ✅ Data integrity

### **3. Scalability**
- ✅ Multiple users can access simultaneously
- ✅ Can add mobile app later
- ✅ Can integrate with other systems
- ✅ Horizontal scaling possible

### **4. Features**
- ✅ Real file upload & storage
- ✅ Advanced search & filtering
- ✅ Real-time statistics
- ✅ Email notifications
- ✅ Audit trail

### **5. Compliance**
- ✅ Better data protection
- ✅ Audit capabilities
- ✅ User activity tracking
- ✅ GDPR-ready features

---

## ⚠️ Risks & Challenges

### **Technical Risks:**
1. **Database Migration** - Need to migrate existing localStorage data
2. **Breaking Changes** - Frontend needs significant refactoring
3. **File Storage** - Need proper file storage solution (local/cloud)
4. **Performance** - Network latency vs localStorage speed

### **Operational Risks:**
1. **Hosting Costs** - Need server + database hosting
2. **Maintenance** - Backend requires ongoing maintenance
3. **Backup Strategy** - Need automated backup solution
4. **Monitoring** - Need logging & monitoring tools

### **Mitigation Strategies:**
1. ✅ Use migration scripts for data transfer
2. ✅ Implement feature flags for gradual rollout
3. ✅ Use cloud storage (AWS S3, Google Cloud Storage)
4. ✅ Implement caching (Redis) for performance
5. ✅ Use managed database services (AWS RDS, DigitalOcean)
6. ✅ Implement automated backups
7. ✅ Use logging services (Winston, Morgan)
8. ✅ Implement health check endpoints

---

## 💡 Recommendations

### **Immediate Actions:**
1. ✅ **Setup development environment** for backend
2. ✅ **Create database schema** based on current data models
3. ✅ **Implement authentication API** first (highest priority)
4. ✅ **Setup CI/CD pipeline** for automated testing

### **Short-term (1-3 months):**
1. ✅ Implement core APIs (Pemilik, Pengajuan, Dokumen)
2. ✅ Integrate frontend with APIs
3. ✅ Implement file upload functionality
4. ✅ Add proper error handling & validation

### **Long-term (3-6 months):**
1. ✅ Implement advanced features (notifications, reports)
2. ✅ Add analytics & monitoring
3. ✅ Optimize performance
4. ✅ Consider microservices architecture if needed

---

## 📝 Conclusion

Mengimplementasikan API yang didokumentasikan akan **significantly improve** sistem SKHM dalam hal:
- **Security** (dari localStorage ke JWT + database)
- **Reliability** (data persistence)
- **Scalability** (multi-user support)
- **Features** (file upload, notifications, etc.)

**Estimated Total Effort:** 11 weeks (2.75 months)
**Estimated Cost:** $15,000 - $25,000 (tergantung tim)
**ROI:** High - sistem menjadi production-ready

**Recommendation:** **PROCEED** dengan implementasi API menggunakan **gradual migration strategy** untuk meminimalkan risk.

---

**Prepared by:** AI Analysis
**Date:** 2024-12-02
**Version:** 1.0
