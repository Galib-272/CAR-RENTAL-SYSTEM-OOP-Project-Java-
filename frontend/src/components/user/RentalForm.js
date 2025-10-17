import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Car, User, Phone, Calendar, DollarSign } from 'lucide-react';

import { carAPI, rentalAPI } from '../../services/api';

const RentalForm = () => {
  const { carId } = useParams();
  const navigate = useNavigate();
  
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    customerName: '',
    customerId: '',
    mobileNumber: '',
    email: '',
    rentalDays: 1
  });

  useEffect(() => {
    fetchCar();
  }, [carId]);

  const fetchCar = async () => {
    try {
      setLoading(true);
      const response = await carAPI.getById(carId);
      setCar(response.data);
    } catch (error) {
      toast.error('Failed to fetch car details');
      console.error('Error fetching car:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const rentalData = {
        carId: car.carId,
        customerName: formData.customerName,
        customerId: parseInt(formData.customerId),
        mobileNumber: formData.mobileNumber,
        email: formData.email || undefined,
        rentalDays: parseInt(formData.rentalDays)
      };

      await rentalAPI.create(rentalData);
      toast.success('Car rented successfully!');
      navigate('/user/rentals');
    } catch (error) {
      toast.error(error.response?.data || 'Failed to rent car');
      console.error('Error renting car:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const totalCost = car ? car.costPerDay * formData.rentalDays : 0;

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="loading"></div>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">Car not found</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="card mb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Rent a Car</h2>
        
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <div className="flex items-center space-x-3">
            <Car className="h-8 w-8 text-blue-600" />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{car.model}</h3>
              <p className="text-sm text-gray-600">ID: {car.carId}</p>
              <p className="text-sm text-gray-600">${car.costPerDay} per day</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="form-group">
              <label htmlFor="customerName" className="form-label">
                <User className="h-4 w-4 inline mr-1" />
                Full Name *
              </label>
              <input
                type="text"
                id="customerName"
                name="customerName"
                required
                className="form-input"
                placeholder="Enter your full name"
                value={formData.customerName}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="customerId" className="form-label">
                Customer ID *
              </label>
              <input
                type="number"
                id="customerId"
                name="customerId"
                required
                className="form-input"
                placeholder="Enter your customer ID"
                value={formData.customerId}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="form-group">
              <label htmlFor="mobileNumber" className="form-label">
                <Phone className="h-4 w-4 inline mr-1" />
                Mobile Number *
              </label>
              <input
                type="tel"
                id="mobileNumber"
                name="mobileNumber"
                required
                className="form-input"
                placeholder="Enter your mobile number"
                value={formData.mobileNumber}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email (Optional)
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-input"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="rentalDays" className="form-label">
              <Calendar className="h-4 w-4 inline mr-1" />
              Rental Duration (Days) *
            </label>
            <input
              type="number"
              id="rentalDays"
              name="rentalDays"
              required
              min="1"
              max="60"
              className="form-input"
              value={formData.rentalDays}
              onChange={handleChange}
            />
            <p className="text-sm text-gray-500 mt-1">
              Maximum rental period is 60 days
            </p>
          </div>

          <div className="bg-blue-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <DollarSign className="h-5 w-5 text-blue-600" />
                <span className="text-lg font-semibold text-gray-900">Total Cost:</span>
              </div>
              <span className="text-2xl font-bold text-blue-600">
                ${totalCost.toFixed(2)}
              </span>
            </div>
            <p className="text-sm text-gray-600 mt-1">
              ${car.costPerDay} × {formData.rentalDays} days
            </p>
          </div>

          <div className="flex space-x-4">
            <button
              type="submit"
              disabled={submitting}
              className="btn btn-primary flex-1"
            >
              {submitting ? (
                <div className="flex items-center justify-center">
                  <div className="loading mr-2"></div>
                  Processing...
                </div>
              ) : (
                'Confirm Rental'
              )}
            </button>
            <button
              type="button"
              onClick={() => navigate('/user/cars')}
              className="btn btn-secondary flex-1"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RentalForm;