// frontend/src/services/api.js
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  timeout: 15000,
});

// Public store display settings from MySQL
export const fetchPublicSettings = async () => {
  const response = await api.get('/settings/public');
  return response.data;
};

// Public department categories from MySQL
export const fetchDepartments = async (group) => {
  const params = group && group !== 'ALL' ? { group } : {};
  const response = await api.get('/departments', { params });
  return response.data;
};

// Public gallery images from MySQL
export const fetchGallery = async () => {
  const response = await api.get('/gallery');
  return response.data;
};

// Admin Auth & Management
const authHeaders = () => {
  const token = localStorage.getItem('ab_admin_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const adminLogin = async (email, password) => {
  const response = await api.post('/admin/login', { email, password });
  return response.data;
};

export const adminChangePassword = async (new_password) => {
  const response = await api.post('/admin/change-password', { new_password }, { headers: authHeaders() });
  return response.data;
};

export const adminUpdateSettings = async (data) => {
  const response = await api.put('/admin/settings', data, { headers: authHeaders() });
  return response.data;
};

export const adminUploadImage = async (file, folder = 'general') => {
  const formData = new FormData();
  formData.append('image', file);
  formData.append('folder', folder);
  const response = await api.post('/admin/upload', formData, {
    headers: { ...authHeaders(), 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const adminAddGalleryImage = async (title, image_url) => {
  const response = await api.post('/admin/gallery', { title, image_url }, { headers: authHeaders() });
  return response.data;
};

export const adminDeleteGalleryImage = async (id) => {
  const response = await api.delete(`/admin/gallery/${id}`, { headers: authHeaders() });
  return response.data;
};

export const adminCreateDepartment = async (data) => {
  const response = await api.post('/admin/departments', data, { headers: authHeaders() });
  return response.data;
};

export const adminUpdateDepartment = async (id, data) => {
  const response = await api.put(`/admin/departments/${id}`, data, { headers: authHeaders() });
  return response.data;
};

export const adminDeleteDepartment = async (id) => {
  const response = await api.delete(`/admin/departments/${id}`, { headers: authHeaders() });
  return response.data;
};

export default api;
