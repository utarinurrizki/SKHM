import axios from 'axios';

// Base API URL - backend menggunakan /api prefix
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// Create axios instance
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor - add token to all requests
api.interceptors.request.use(
    (config) => {
        const auth = JSON.parse(localStorage.getItem('auth') || '{}');
        if (auth.token) {
            config.headers.Authorization = `Bearer ${auth.token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor - handle errors globally
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Token expired or invalid
            localStorage.removeItem('auth');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// ============================================
// AUTHENTICATION APIs
// ============================================

export const authAPI = {
    // Test database connection
    testConnection: () => api.get('/auth/conn'),

    // Register new user
    register: (data) => api.post('/auth/register', data),

    // Login
    login: (data) => api.post('/auth/login', data),

    // Verify token
    verifyToken: (token) => api.post('/auth/verify', { token }),

    // Refresh token
    refreshToken: (token) => api.post('/auth/refresh', { token }),

    // Logout
    logout: () => api.post('/auth/logout'),

    // Forgot password
    forgotPassword: (email) => api.post('/auth/forgot-password', { email }),

    // Reset password
    resetPassword: (token, newPassword) =>
        api.post('/auth/reset-password', { token, newPassword }),

    // Get profile
    getProfile: () => api.get('/auth/profile'),
};

// ============================================
// USER MANAGEMENT APIs (Admin Only)
// ============================================

export const userAPI = {
    // Get all users with pagination and filters
    getAll: (params) => api.get('/auth/admin/users', { params }),

    // Update user status
    updateStatus: (id, isActive) =>
        api.patch(`/auth/admin/users/${id}/status`, { is_active: isActive }),

    // Update user role
    updateRole: (id, role) =>
        api.patch(`/auth/admin/users/${id}/role`, { role }),
};

// ============================================
// DOCUMENT TYPES APIs
// ============================================

export const documentTypeAPI = {
    // Get all document types
    getAll: () => api.get('/requirements/document-types'),

    // Create document type (Admin/Petugas only)
    create: (data) => api.post('/requirements/document-types', data),

    // Update document type
    update: (id, data) => api.put(`/requirements/document-types/${id}`, data),

    // Delete document type
    delete: (id) => api.delete(`/requirements/document-types/${id}`),
};

// ============================================
// DOCUMENTS APIs
// ============================================

export const documentAPI = {
    // Get all documents with pagination and filters
    getAll: (params) => api.get('/requirements/documents', { params }),

    // Get document by ID
    getById: (id) => api.get(`/requirements/documents/${id}`),

    // Create document with file upload
    create: (formData) =>
        api.post('/requirements/documents', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        }),

    // Update document status (Admin/Petugas only)
    updateStatus: (id, status, catatan) =>
        api.patch(`/requirements/documents/${id}/status`, { status, catatan }),

    // Delete document
    delete: (id) => api.delete(`/requirements/documents/${id}`),
};

// ============================================
// PEMILIK APIs
// ============================================

export const pemilikAPI = {
    // Get all pemilik with pagination
    getAll: (params) => api.get('/requirements/pemilik', { params }),

    // Get pemilik by ID
    getById: (id) => api.get(`/requirements/pemilik/${id}`),

    // Create pemilik
    create: (data) => api.post('/requirements/pemilik', data),

    // Update pemilik
    update: (id, data) => api.put(`/requirements/pemilik/${id}`, data),

    // Delete pemilik
    delete: (id) => api.delete(`/requirements/pemilik/${id}`),
};

// ============================================
// PENGAJUAN SKHM APIs
// ============================================

export const pengajuanAPI = {
    // Get all pengajuan with pagination and filters
    getAll: (params) => api.get('/requirements/pengajuan', { params }),

    // Get pengajuan by ID
    getById: (id) => api.get(`/requirements/pengajuan/${id}`),

    // Create pengajuan with multiple files
    create: (formData) =>
        api.post('/requirements/pengajuan', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        }),

    // Update pengajuan status (Admin/Petugas only)
    updateStatus: (id, status, catatan) =>
        api.patch(`/requirements/pengajuan/${id}/status`, { status, catatan }),

    // Delete pengajuan
    delete: (id) => api.delete(`/requirements/pengajuan/${id}`),

    // Get track status options
    getTrackStatusOptions: () => api.get('/requirements/track-status'),
};

// ============================================
// SURAT KETERANGAN APIs
// ============================================

export const suratKeteranganAPI = {
    // Get all surat keterangan with pagination and filters
    getAll: (params) => api.get('/requirements/surat-keterangan', { params }),

    // Get surat keterangan by ID
    getById: (id) => api.get(`/requirements/surat-keterangan/${id}`),

    // Create surat keterangan (Admin/Petugas only)
    create: (data) => api.post('/requirements/surat-keterangan', data),

    // Update surat keterangan
    update: (id, data) => api.put(`/requirements/surat-keterangan/${id}`, data),

    // Delete surat keterangan
    delete: (id) => api.delete(`/requirements/surat-keterangan/${id}`),
};

// ============================================
// DASHBOARD APIs
// ============================================

export const dashboardAPI = {
    // Get dashboard statistics (Admin/Petugas only)
    getStats: () => api.get('/requirements/dashboard/stats'),
};

// Export default api instance for custom requests
export default api;
