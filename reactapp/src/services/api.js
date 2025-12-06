import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

console.log('API Base URL:', API_BASE_URL);

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (credentials) => {
    console.log('Login attempt:', credentials);
    console.log('Login URL:', API_BASE_URL + '/auth/login');
    return api.post('/auth/login', credentials).catch(error => {
      console.error('Login API error:', error);
      if (error.code === 'ERR_NETWORK') {
        console.error('Network error - backend may not be running');
      }
      throw error;
    });
  },
  register: (userData) => {
    console.log('Registering user:', userData);
    console.log('API URL:', API_BASE_URL + '/auth/register');
    return api.post('/auth/register', userData).catch(error => {
      console.error('Registration API error:', error);
      console.error('Error response:', error.response);
      throw error;
    });
  },
};

export const candidateAPI = {
  getAll: () => api.get('/candidates'),
  getById: (id) => api.get(`/candidates/${id}`),
  create: (candidate) => api.post('/candidates', candidate),
  update: (id, candidate) => api.put(`/candidates/${id}`, candidate),
  delete: (id) => api.delete(`/candidates/${id}`),
  getByStatus: (status) => api.get(`/candidates/status/${status}`),
  getInterviews: (candidateId) => api.get(`/candidate/${candidateId}/interviews`),
  getFeedback: (candidateId) => api.get(`/candidate/${candidateId}/feedback`),
  getNotifications: (candidateId) => api.get(`/candidate/${candidateId}/notifications`),
};

export const interviewAPI = {
  getAll: () => api.get('/interviews'),
  getById: (id) => api.get(`/interviews/${id}`),
  create: (interview) => api.post('/interviews', interview),
  update: (id, interview) => api.put(`/interviews/${id}`, interview),
  delete: (id) => api.delete(`/interviews/${id}`),
  getByInterviewer: (id) => api.get(`/interviews/interviewer/${id}`),
  getByCandidate: (id) => api.get(`/interviews/candidate/${id}`),
};

export const feedbackAPI = {
  getAll: () => api.get('/feedback'),
  getById: (id) => api.get(`/feedback/${id}`),
  create: (feedback) => api.post('/feedback', feedback),
  update: (id, feedback) => api.put(`/feedback/${id}`, feedback),
  delete: (id) => api.delete(`/feedback/${id}`),
  getByInterview: (id) => api.get(`/feedback/interview/${id}`),
};

export const userAPI = {
  getAll: () => api.get('/users'),
  getById: (id) => api.get(`/users/${id}`),
  getByRole: (role) => api.get(`/users/role/${role}`),
  update: (id, user) => api.put(`/users/${id}`, user),
  delete: (id) => api.delete(`/users/${id}`),
};

export default api;