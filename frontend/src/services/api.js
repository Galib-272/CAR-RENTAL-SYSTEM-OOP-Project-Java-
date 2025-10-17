import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';

export const authAPI = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to include auth token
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

// Add response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Car API
export const carAPI = {
  getAll: () => api.get('/api/cars'),
  getAvailable: () => api.get('/api/cars/available'),
  getRented: () => api.get('/api/cars/rented'),
  getById: (id) => api.get(`/api/cars/${id}`),
  create: (carData) => api.post('/api/cars', carData),
  update: (id, carData) => api.put(`/api/cars/${id}`, carData),
  delete: (id) => api.delete(`/api/cars/${id}`),
  search: (model) => api.get(`/api/cars/search?model=${model}`),
};

// Rental API
export const rentalAPI = {
  getAll: () => api.get('/api/rentals'),
  getActive: () => api.get('/api/rentals/active'),
  getByCustomerId: (customerId) => api.get(`/api/rentals/customer/${customerId}`),
  getByCarId: (carId) => api.get(`/api/rentals/car/${carId}`),
  getById: (id) => api.get(`/api/rentals/${id}`),
  create: (rentalData) => api.post('/api/rentals', rentalData),
  return: (id) => api.put(`/api/rentals/${id}/return`),
  cancel: (id) => api.put(`/api/rentals/${id}/cancel`),
};

// Customer API
export const customerAPI = {
  getAll: () => api.get('/api/customers'),
  getById: (id) => api.get(`/api/customers/${id}`),
  getByCustomerId: (customerId) => api.get(`/api/customers/customer-id/${customerId}`),
  create: (customerData) => api.post('/api/customers', customerData),
  update: (id, customerData) => api.put(`/api/customers/${id}`, customerData),
  delete: (id) => api.delete(`/api/customers/${id}`),
};