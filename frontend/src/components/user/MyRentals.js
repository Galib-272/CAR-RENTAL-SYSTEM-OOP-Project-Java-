import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { Calendar, Car, User, DollarSign, CheckCircle, XCircle, Clock } from 'lucide-react';

import { rentalAPI } from '../../services/api';

const MyRentals = () => {
  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchMyRentals();
  }, []);

  const fetchMyRentals = async () => {
    try {
      setLoading(true);
      const response = await rentalAPI.getAll();
      setRentals(response.data);
    } catch (error) {
      toast.error('Failed to fetch your rentals');
      console.error('Error fetching rentals:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReturn = async (id) => {
    try {
      await rentalAPI.return(id);
      toast.success('Car returned successfully');
      fetchMyRentals();
    } catch (error) {
      toast.error('Failed to return car');
      console.error('Error returning car:', error);
    }
  };

  const handleCancel = async (id) => {
    if (window.confirm('Are you sure you want to cancel this rental?')) {
      try {
        await rentalAPI.cancel(id);
        toast.success('Rental cancelled successfully');
        fetchMyRentals();
      } catch (error) {
        toast.error('Failed to cancel rental');
        console.error('Error cancelling rental:', error);
      }
    }
  };

  const filteredRentals = rentals.filter(rental => {
    if (filter === 'active') return rental.status === 'ACTIVE';
    if (filter === 'returned') return rental.status === 'RETURNED';
    if (filter === 'cancelled') return rental.status === 'CANCELLED';
    return true;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'ACTIVE':
        return 'bg-green-100 text-green-800';
      case 'RETURNED':
        return 'bg-blue-100 text-blue-800';
      case 'CANCELLED':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'ACTIVE':
        return <Clock className="h-4 w-4" />;
      case 'RETURNED':
        return <CheckCircle className="h-4 w-4" />;
      case 'CANCELLED':
        return <XCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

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
        <h2 className="text-xl font-semibold text-gray-900">My Rentals</h2>
        <div className="flex space-x-2">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="form-select"
          >
            <option value="all">All Rentals</option>
            <option value="active">Active</option>
            <option value="returned">Returned</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredRentals.map((rental) => (
          <div key={rental.id} className="card">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center space-x-2">
                {getStatusIcon(rental.status)}
                <span className="text-sm text-gray-600">
                  {formatDate(rental.rentalDate)}
                </span>
              </div>
              <span className={`px-2 py-1 text-xs font-medium rounded-full flex items-center space-x-1 ${getStatusColor(rental.status)}`}>
                {getStatusIcon(rental.status)}
                <span>{rental.status}</span>
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Car className="h-4 w-4 text-gray-400" />
                <span className="text-sm font-medium">{rental.car.model}</span>
                <span className="text-sm text-gray-500">(ID: {rental.car.carId})</span>
              </div>

              <div className="flex items-center space-x-2">
                <User className="h-4 w-4 text-gray-400" />
                <span className="text-sm">{rental.customer.name}</span>
                <span className="text-sm text-gray-500">(ID: {rental.customer.customerId})</span>
              </div>

              <div className="flex items-center space-x-2">
                <DollarSign className="h-4 w-4 text-gray-400" />
                <span className="text-sm">
                  ${rental.car.costPerDay}/day × {rental.rentalDays} days
                </span>
              </div>

              <div className="text-lg font-semibold text-blue-600">
                Total: ${rental.totalCost}
              </div>
            </div>

            {rental.status === 'ACTIVE' && (
              <div className="flex space-x-2 mt-4">
                <button
                  onClick={() => handleReturn(rental.id)}
                  className="btn btn-success btn-sm flex-1"
                >
                  <CheckCircle className="h-4 w-4 mr-1" />
                  Return Car
                </button>
                <button
                  onClick={() => handleCancel(rental.id)}
                  className="btn btn-danger btn-sm flex-1"
                >
                  <XCircle className="h-4 w-4 mr-1" />
                  Cancel
                </button>
              </div>
            )}

            {rental.returnDate && (
              <div className="mt-2 text-sm text-gray-500">
                Returned: {formatDate(rental.returnDate)}
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredRentals.length === 0 && (
        <div className="text-center py-8">
          <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">No rentals found</p>
        </div>
      )}
    </div>
  );
};

export default MyRentals;