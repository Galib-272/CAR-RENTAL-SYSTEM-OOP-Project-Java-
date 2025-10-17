import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

import { carAPI } from '../../services/api';

const CarForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    model: '',
    carId: '',
    costPerDay: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEdit) {
      fetchCar();
    }
  }, [id, isEdit]);

  const fetchCar = async () => {
    try {
      setLoading(true);
      const response = await carAPI.getById(id);
      const car = response.data;
      setFormData({
        model: car.model,
        carId: car.carId.toString(),
        costPerDay: car.costPerDay.toString()
      });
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
    setLoading(true);

    try {
      const carData = {
        model: formData.model,
        carId: parseInt(formData.carId),
        costPerDay: parseFloat(formData.costPerDay)
      };

      if (isEdit) {
        await carAPI.update(id, carData);
        toast.success('Car updated successfully');
      } else {
        await carAPI.create(carData);
        toast.success('Car created successfully');
      }

      navigate('/admin/cars');
    } catch (error) {
      toast.error(error.response?.data || 'Failed to save car');
      console.error('Error saving car:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading && isEdit) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="loading"></div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          {isEdit ? 'Edit Car' : 'Add New Car'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="form-group">
            <label htmlFor="model" className="form-label">
              Car Model *
            </label>
            <input
              type="text"
              id="model"
              name="model"
              required
              className="form-input"
              placeholder="Enter car model"
              value={formData.model}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="carId" className="form-label">
              Car ID *
            </label>
            <input
              type="number"
              id="carId"
              name="carId"
              required
              className="form-input"
              placeholder="Enter car ID"
              value={formData.carId}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="costPerDay" className="form-label">
              Cost Per Day ($) *
            </label>
            <input
              type="number"
              id="costPerDay"
              name="costPerDay"
              required
              min="0"
              step="0.01"
              className="form-input"
              placeholder="Enter cost per day"
              value={formData.costPerDay}
              onChange={handleChange}
            />
          </div>

          <div className="flex space-x-4">
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary flex-1"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="loading mr-2"></div>
                  {isEdit ? 'Updating...' : 'Creating...'}
                </div>
              ) : (
                isEdit ? 'Update Car' : 'Create Car'
              )}
            </button>
            <button
              type="button"
              onClick={() => navigate('/admin/cars')}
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

export default CarForm;