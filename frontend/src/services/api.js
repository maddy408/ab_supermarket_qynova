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

export default api;
