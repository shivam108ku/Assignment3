import axios from 'axios';
import useAuthStore from '../store/authStore';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 errors (logout)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ========== AUTH ENDPOINTS ==========
export const login = async (email, password) => {
  const response = await api.post('/auth/login', { email, password });
  return response.data;
};

export const signup = async (email, password, firstName, lastName) => {
  const response = await api.post('/auth/signup', { email, password, firstName, lastName });
  return response.data;
};

export const getProfile = async () => {
  const response = await api.get('/auth/profile');
  return response.data.data;
};

// ========== BLOG ENDPOINTS ==========
export const getBlogs = async (page = 1, limit = 10) => {
  const response = await api.get(`/blogs?page=${page}&limit=${limit}`);
  return response.data.data;
};

export const getBlogById = async (id) => {
  const response = await api.get(`/blogs/${id}`);
  return response.data.data;
};

export const getBlogBySlug = async (slug) => {
  const response = await api.get(`/blogs/slug/${slug}`);
  return response.data.data;
};

export const searchBlogs = async (q, page = 1) => {
  const response = await api.get(`/blogs/search?q=${q}&page=${page}`);
  return response.data.data;
};

export const getBlogStats = async () => {
  const response = await api.get(`/blogs/stats`);
  return response.data.data;
};

// ========== CONTACT ENDPOINTS ==========
export const submitContactForm = async (data) => {
  const response = await api.post('/contact/submit', data);
  return response.data;
};

export default api;
