import axios from 'axios';

/**
 * Central Axios HTTP client for all frontend -> backend API calls.
 * Dev requests to `/api/*` are proxied by `frontend/vite.config.js` to `http://localhost:8082/api/*`.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: attaches JWT from localStorage so backend `security/JwtFilter.java` authenticates the user
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor: clears expired/invalid session on 401, skipping auth endpoints so login errors still render
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isAuthRequest = error.config?.url?.includes('/auth/');
    if (error.response?.status === 401 && !isAuthRequest && window.location.pathname !== '/login') {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// --- Auth endpoints -> backend controller/AuthController.java ---
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  guest: () => api.post('/auth/guest'),
};

// --- Transaction endpoints -> backend controller/TransactionController.java ---
export const transactionAPI = {
  getAll: (params) => api.get('/transactions', { params }),
  create: (data) => api.post('/transactions', data),
  update: (id, data) => api.put(`/transactions/${id}`, data),
  delete: (id) => api.delete(`/transactions/${id}`),
  getSummary: () => api.get('/transactions/summary'),
};

// --- Report endpoints -> backend controller/ReportController.java ---
export const reportAPI = {
  getCategory: (type = 'Expense') => api.get('/reports/category', { params: { type } }),
  getMonthly: () => api.get('/reports/monthly'),
};

export default api;
