import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Car, Search, Calendar, DollarSign } from 'lucide-react';

import { carAPI } from '../../services/api';

const AvailableCars = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchAvailableCars();
  }, []);

  const fetchAvailableCars = async () => {
    try {
      setLoading(true);
      const response = await carAPI.getAvailable();
      setCars(response.data);
    } catch (error) {
      toast.error('Failed to fetch available cars');
      console.error('Error fetching cars:', error);
    } finally {
      setLoading(false);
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
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900">Available Cars</h2>
        <p className="text-gray-600">{filteredCars.length} cars available</p>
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
          <div key={car.id} className="card hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {car.model}
                </h3>
                <p className="text-sm text-gray-600">ID: {car.carId}</p>
              </div>
              <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                Available
              </span>
            </div>
            
            <div className="mb-4">
              <div className="flex items-center space-x-2 mb-2">
                <DollarSign className="h-4 w-4 text-gray-400" />
                <span className="text-2xl font-bold text-blue-600">
                  ${car.costPerDay}
                </span>
                <span className="text-sm text-gray-500">per day</span>
              </div>
            </div>

            <div className="flex space-x-2">
              <Link
                to={`/user/cars/rent/${car.id}`}
                className="btn btn-primary flex-1 flex items-center justify-center space-x-2"
              >
                <Calendar className="h-4 w-4" />
                <span>Rent Now</span>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {filteredCars.length === 0 && (
        <div className="text-center py-8">
          <Car className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">No cars available</p>
        </div>
      )}
    </div>
  );
};

export default AvailableCars;