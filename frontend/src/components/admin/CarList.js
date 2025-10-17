import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Eye, Search } from 'lucide-react';
import { toast } from 'react-toastify';

import { carAPI } from '../../services/api';

const CarList = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      setLoading(true);
      const response = await carAPI.getAll();
      setCars(response.data);
    } catch (error) {
      toast.error('Failed to fetch cars');
      console.error('Error fetching cars:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this car?')) {
      try {
        await carAPI.delete(id);
        toast.success('Car deleted successfully');
        fetchCars();
      } catch (error) {
        toast.error('Failed to delete car');
        console.error('Error deleting car:', error);
      }
    }
  };

  const filteredCars = cars.filter(car =>
    car.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
    car.carId.toString().includes(searchTerm)
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="loading"></div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900">Cars Management</h2>
        <Link
          to="/admin/cars/new"
          className="btn btn-primary flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Add Car</span>
        </Link>
      </div>

      <div className="flex items-center space-x-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search cars..."
            className="form-input pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCars.map((car) => (
          <div key={car.id} className="card">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {car.model}
                </h3>
                <p className="text-sm text-gray-600">ID: {car.carId}</p>
              </div>
              <span
                className={`px-2 py-1 text-xs font-medium rounded-full ${
                  car.isAvailable
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                }`}
              >
                {car.isAvailable ? 'Available' : 'Rented'}
              </span>
            </div>
            
            <div className="mb-4">
              <p className="text-2xl font-bold text-blue-600">
                ${car.costPerDay}
                <span className="text-sm font-normal text-gray-500">/day</span>
              </p>
            </div>

            <div className="flex space-x-2">
              <Link
                to={`/admin/cars/edit/${car.id}`}
                className="btn btn-secondary btn-sm flex-1"
              >
                <Edit className="h-4 w-4 mr-1" />
                Edit
              </Link>
              <button
                onClick={() => handleDelete(car.id)}
                className="btn btn-danger btn-sm flex-1"
              >
                <Trash2 className="h-4 w-4 mr-1" />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredCars.length === 0 && (
        <div className="text-center py-8">
          <Car className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">No cars found</p>
        </div>
      )}
    </div>
  );
};

export default CarList;