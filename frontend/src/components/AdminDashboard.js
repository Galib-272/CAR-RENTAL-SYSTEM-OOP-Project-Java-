import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Car, 
  Users, 
  Calendar, 
  Plus, 
  Trash2, 
  Edit, 
  Eye,
  Search,
  Filter
} from 'lucide-react';
import { toast } from 'react-toastify';

import { carAPI, rentalAPI, customerAPI } from '../services/api';
import CarList from './admin/CarList';
import CarForm from './admin/CarForm';
import RentalList from './admin/RentalList';
import CustomerList from './admin/CustomerList';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('cars');
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname.split('/')[2];
    if (path) {
      setActiveTab(path);
    }
  }, [location]);

  const tabs = [
    { id: 'cars', label: 'Cars', icon: Car, path: '/admin/cars' },
    { id: 'rentals', label: 'Rentals', icon: Calendar, path: '/admin/rentals' },
    { id: 'customers', label: 'Customers', icon: Users, path: '/admin/customers' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Admin Dashboard
        </h1>
        <p className="text-gray-600">
          Manage cars, rentals, and customers
        </p>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <Link
                  key={tab.id}
                  to={tab.path}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{tab.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-6">
          <Routes>
            <Route path="/" element={<CarList />} />
            <Route path="/cars" element={<CarList />} />
            <Route path="/cars/new" element={<CarForm />} />
            <Route path="/cars/edit/:id" element={<CarForm />} />
            <Route path="/rentals" element={<RentalList />} />
            <Route path="/customers" element={<CustomerList />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;