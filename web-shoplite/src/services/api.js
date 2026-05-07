import axios from 'axios';

// 1. CONFIGURACIÓN DEL SERVICIO API (Axios)
const API_URL = import.meta.env.VITE_API_URL || 'https://localhost:7009/api';

const api = axios.create({
  baseURL: API_URL,
});

// Interceptor para inyectar token JWT
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default api;
