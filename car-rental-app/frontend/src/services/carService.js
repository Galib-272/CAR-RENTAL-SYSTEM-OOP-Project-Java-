import api from './api';

export const carService = {
  getCars: async (availableOnly = false) => {
    const params = availableOnly ? { available: 'true' } : {};
    const response = await api.get('/cars', { params });
    return response.data;
  },

  getCar: async (id) => {
    const response = await api.get(`/cars/${id}`);
    return response.data;
  },

  addCar: async (carData) => {
    const response = await api.post('/cars', carData);
    return response.data.car;
  },

  updateCar: async (id, carData) => {
    const response = await api.put(`/cars/${id}`, carData);
    return response.data.car;
  },

  deleteCar: async (id) => {
    const response = await api.delete(`/cars/${id}`);
    return response.data;
  }
};