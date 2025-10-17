import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Car, 
  Calendar, 
  History,
  Search
} from 'lucide-react';

import AvailableCars from './user/AvailableCars';
import MyRentals from './user/MyRentals';
import RentalForm from './user/RentalForm';

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState('cars');
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname.split('/')[2];
    if (path) {
      setActiveTab(path);
    }
  }, [location]);

  const tabs = [
    { id: 'cars', label: 'Available Cars', icon: Car, path: '/user/cars' },
    { id: 'rentals', label: 'My Rentals', icon: Calendar, path: '/user/rentals' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          User Dashboard
        </h1>
        <p className="text-gray-600">
          Browse available cars and manage your rentals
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
            <Route path="/" element={<AvailableCars />} />
            <Route path="/cars" element={<AvailableCars />} />
            <Route path="/cars/rent/:carId" element={<RentalForm />} />
            <Route path="/rentals" element={<MyRentals />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;