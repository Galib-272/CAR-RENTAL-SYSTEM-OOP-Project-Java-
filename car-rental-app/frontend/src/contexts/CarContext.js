import React, { createContext, useContext, useState } from 'react';
import { carService } from '../services/carService';

const CarContext = createContext();

export const useCars = () => {
  const context = useContext(CarContext);
  if (!context) {
    throw new Error('useCars must be used within a CarProvider');
  }
  return context;
};

export const CarProvider = ({ children }) => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCars = async (availableOnly = false) => {
    setLoading(true);
    try {
      const data = await carService.getCars(availableOnly);
      setCars(data);
    } catch (error) {
      console.error('Error fetching cars:', error);
    } finally {
      setLoading(false);
    }
  };

  const addCar = async (carData) => {
    try {
      const newCar = await carService.addCar(carData);
      setCars(prev => [newCar, ...prev]);
      return { success: true };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Failed to add car' };
    }
  };

  const updateCar = async (id, carData) => {
    try {
      const updatedCar = await carService.updateCar(id, carData);
      setCars(prev => prev.map(car => car._id === id ? updatedCar : car));
      return { success: true };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Failed to update car' };
    }
  };

  const deleteCar = async (id) => {
    try {
      await carService.deleteCar(id);
      setCars(prev => prev.filter(car => car._id !== id));
      return { success: true };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Failed to delete car' };
    }
  };

  const value = {
    cars,
    loading,
    fetchCars,
    addCar,
    updateCar,
    deleteCar
  };

  return (
    <CarContext.Provider value={value}>
      {children}
    </CarContext.Provider>
  );
};