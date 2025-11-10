import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth APIs
export const register = (data) => api.post('/auth/register', data);
export const login = (data) => api.post('/auth/login', data);

// Upload APIs
export const uploadFile = (formData) => {
  return api.post('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};
export const getDocuments = () => api.get('/upload');
export const deleteDocument = (id) => api.delete(`/upload/${id}`);

// Chat APIs
export const getUsers = () => api.get('/chat/users');
export const sendMessage = (data) => api.post('/chat/send', data);
export const getConversation = (userId) => api.get(`/chat/conversation/${userId}`);

export default api;
