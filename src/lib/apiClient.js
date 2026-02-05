import axios from 'axios';

// Get API base URL from environment or use default
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 
  (typeof window !== 'undefined' && window.location.origin) || 
  'http://localhost:3000';

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 30000
});

// Add request interceptor for auth tokens if needed
client.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Add response interceptor for error handling
client.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error.response?.data || error.message);
  }
);

export const apiClient = {
  // Requests
  getRequests: () => client.get('/api/requests'),
  getRequest: (requestId) => client.get(`/api/requests/${requestId}`),
  seedRequests: () => client.post('/api/requests/seed'),

  // Submissions
  submitVerification: (requestId, data) => 
    client.post(`/api/requests/${requestId}/submissions`, data),

  // Verification
  verifySubmission: (requestId, data) => 
    client.post(`/api/requests/${requestId}/verify`, data),

  // SWAT Decision
  submitSwatDecision: (requestId, data) => 
    client.post(`/api/requests/${requestId}/swat-decision`, data)
};

export default apiClient;
