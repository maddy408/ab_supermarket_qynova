// frontend/src/services/api.js
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  timeout: 15000,
});

// Request interceptor for auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('ab_admin_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for session expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // If unauthorized and currently in admin route, clear token
      if (window.location.pathname.startsWith('/admin') && window.location.pathname !== '/admin/login') {
        localStorage.removeItem('ab_admin_token');
        localStorage.removeItem('ab_admin_user');
        window.location.href = '/admin/login?expired=1';
      }
    }
    return Promise.reject(error);
  }
);

// Public API endpoints
export const fetchPublicSettings = async () => {
  const response = await api.get('/settings/public');
  return response.data;
};

export const submitContactEnquiry = async (formData) => {
  const response = await api.post('/contact', formData);
  return response.data;
};

// Public Department categories from MySQL database
export const fetchDepartments = async (group) => {
  const params = group && group !== 'ALL' ? { group } : {};
  const response = await api.get('/departments', { params });
  return response.data;
};

// Admin Auth endpoints
export const adminLogin = async (credentials) => {
  const response = await api.post('/admin/login', credentials);
  return response.data;
};

export const adminLogout = async () => {
  try {
    await api.post('/admin/logout');
  } finally {
    localStorage.removeItem('ab_admin_token');
    localStorage.removeItem('ab_admin_user');
  }
};

export const fetchAdminProfile = async () => {
  const response = await api.get('/admin/profile');
  return response.data;
};

// Admin Management endpoints
export const fetchDashboardStats = async () => {
  const response = await api.get('/admin/dashboard-stats');
  return response.data;
};

export const fetchEnquiries = async (params = {}) => {
  const response = await api.get('/admin/enquiries', { params });
  return response.data;
};

export const fetchEnquiryDetail = async (id) => {
  const response = await api.get(`/admin/enquiries/${id}`);
  return response.data;
};

export const updateEnquiryStatus = async (id, status) => {
  const response = await api.patch(`/admin/enquiries/${id}/status`, { status });
  return response.data;
};

export const updateEnquiryNotes = async (id, notes) => {
  const response = await api.patch(`/admin/enquiries/${id}/notes`, { notes });
  return response.data;
};

export const deleteEnquiry = async (id) => {
  const response = await api.delete(`/admin/enquiries/${id}`);
  return response.data;
};

export const updateAdminSettings = async (settings) => {
  const response = await api.put('/admin/settings', settings);
  return response.data;
};

// Admin Department endpoints
export const fetchAdminDepartments = async () => {
  const response = await api.get('/admin/departments');
  return response.data;
};

export const updateAdminDepartment = async (id, data) => {
  const response = await api.put(`/admin/departments/${id}`, data);
  return response.data;
};

export const createAdminDepartment = async (data) => {
  const response = await api.post('/admin/departments', data);
  return response.data;
};

export const deleteAdminDepartment = async (id) => {
  const response = await api.delete(`/admin/departments/${id}`);
  return response.data;
};

export default api;
