import axios from 'axios';

const API_BASE_URL = 'http://localhost:5183/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const authService = {
  login: (email, password, role) => api.post('/Auth/login', { email, password, role }),
};

export const equipmentService = {
  getAll: () => api.get('/Equipment'),
  getById: (id) => api.get(`/Equipment/${id}`),
  create: (data) => api.post('/Equipment', data),
  update: (id, data) => api.put(`/Equipment/${id}`, data),
  delete: (id) => api.delete(`/Equipment/${id}`),
};

export const requestService = {
  getAll: () => api.get('/Requests'),
  create: (data) => api.post('/Requests', data),
  updateStatus: (id, status) => api.put(`/Requests/${id}/status`, `"${status}"`, { // Send string as JSON body
    headers: { 'Content-Type': 'application/json' }
  }),
};

export default api;
