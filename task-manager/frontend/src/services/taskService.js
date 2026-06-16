import axios from 'axios';

const API_BASE = '/api/contacts';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

// Response interceptor for consistent error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error?.response?.data?.message ||
      error?.message ||
      'An unexpected error occurred';
    return Promise.reject(new Error(message));
  }
);

const taskService = {
  /** GET /api/contacts — fetch all with optional query params */
  getAll: async (params = {}) => {
    const { data } = await api.get('/', { params });
    return data;
  },

  /** GET /api/contacts/:id */
  getById: async (id) => {
    const { data } = await api.get(`/${id}`);
    return data;
  },

  /** POST /api/contacts */
  create: async (contactData) => {
    const { data } = await api.post('/', contactData);
    return data;
  },

  /** PUT /api/contacts/:id */
  update: async (id, contactData) => {
    const { data } = await api.put(`/${id}`, contactData);
    return data;
  },

  /** DELETE /api/contacts/:id */
  delete: async (id) => {
    const { data } = await api.delete(`/${id}`);
    return data;
  },
};

export default taskService;
