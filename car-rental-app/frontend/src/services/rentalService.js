import api from './api';

export const rentalService = {
  getMyRentals: async () => {
    const response = await api.get('/rentals/my-rentals');
    return response.data;
  },

  getAllRentals: async () => {
    const response = await api.get('/rentals/admin');
    return response.data;
  },

  rentCar: async (rentalData) => {
    const response = await api.post('/rentals/rent', rentalData);
    return response.data;
  },

  returnCar: async (rentalId) => {
    const response = await api.post(`/rentals/return/${rentalId}`);
    return response.data;
  },

  cancelRental: async (rentalId) => {
    const response = await api.post(`/rentals/cancel/${rentalId}`);
    return response.data;
  }
};