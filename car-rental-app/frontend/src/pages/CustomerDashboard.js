import React, { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Button,
  Chip,
  Alert
} from '@mui/material';
import {
  DirectionsCar,
  CalendarToday,
  AttachMoney,
  TrendingUp
} from '@mui/icons-material';
import { useCars } from '../contexts/CarContext';
import { useAuth } from '../contexts/AuthContext';
import { rentalService } from '../services/rentalService';
import { useNavigate } from 'react-router-dom';

const CustomerDashboard = () => {
  const { cars, fetchCars } = useCars();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      await fetchCars(true); // Fetch available cars
      const rentalData = await rentalService.getMyRentals();
      setRentals(rentalData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRentCar = async (carId) => {
    try {
      const customerInfo = user.customerInfo || {};
      
      // If customer info is not complete, prompt user
      if (!customerInfo.name || !customerInfo.customerId || !customerInfo.mobileNumber) {
        const name = prompt('Enter your full name:');
        const customerId = prompt('Enter your customer ID:');
        const mobileNumber = prompt('Enter your mobile number:');
        
        if (!name || !customerId || !mobileNumber) {
          alert('All customer information is required');
          return;
        }
        
        customerInfo.name = name;
        customerInfo.customerId = customerId;
        customerInfo.mobileNumber = mobileNumber;
      }

      const rentDays = prompt('Enter number of days to rent (1-60):');
      const days = parseInt(rentDays);
      
      if (!days || days < 1 || days > 60) {
        alert('Please enter a valid number of days (1-60)');
        return;
      }

      await rentalService.rentCar({
        carId,
        rentDays: days,
        customerInfo
      });

      // Refresh data
      fetchData();
      alert('Car rented successfully!');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to rent car');
    }
  };

  const activeRentals = rentals.filter(rental => rental.status === 'active');
  const totalSpent = rentals.reduce((sum, rental) => sum + rental.totalCost, 0);

  const stats = [
    {
      title: 'Available Cars',
      value: cars.filter(car => car.isAvailable).length,
      icon: <DirectionsCar sx={{ fontSize: 40, color: 'primary.main' }} />,
      color: 'primary.main'
    },
    {
      title: 'Active Rentals',
      value: activeRentals.length,
      icon: <CalendarToday sx={{ fontSize: 40, color: 'success.main' }} />,
      color: 'success.main'
    },
    {
      title: 'Total Rentals',
      value: rentals.length,
      icon: <TrendingUp sx={{ fontSize: 40, color: 'info.main' }} />,
      color: 'info.main'
    },
    {
      title: 'Total Spent',
      value: `$${totalSpent}`,
      icon: <AttachMoney sx={{ fontSize: 40, color: 'warning.main' }} />,
      color: 'warning.main'
    }
  ];

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <Typography>Loading...</Typography>
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Welcome, {user.username}!
      </Typography>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card>
              <CardContent>
                <Box display="flex" alignItems="center" justifyContent="space-between">
                  <Box>
                    <Typography color="textSecondary" gutterBottom>
                      {stat.title}
                    </Typography>
                    <Typography variant="h4" component="div" color={stat.color}>
                      {stat.value}
                    </Typography>
                  </Box>
                  {stat.icon}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Quick Actions */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Quick Actions
              </Typography>
              <Box display="flex" flexDirection="column" gap={2}>
                <Button
                  variant="contained"
                  onClick={() => navigate('/cars')}
                  startIcon={<DirectionsCar />}
                >
                  Browse Available Cars
                </Button>
                <Button
                  variant="outlined"
                  onClick={() => navigate('/my-rentals')}
                  startIcon={<CalendarToday />}
                >
                  View My Rentals
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Recent Activity
              </Typography>
              {rentals.length === 0 ? (
                <Typography color="textSecondary">
                  No rentals yet. Start by browsing our cars!
                </Typography>
              ) : (
                <Box>
                  {rentals.slice(0, 3).map((rental) => (
                    <Box key={rental._id} display="flex" justifyContent="space-between" alignItems="center" py={1}>
                      <Typography variant="body2">
                        {rental.car?.model} - {rental.rentDays} days
                      </Typography>
                      <Chip
                        label={rental.status}
                        color={rental.status === 'active' ? 'success' : 'default'}
                        size="small"
                      />
                    </Box>
                  ))}
                  {rentals.length > 3 && (
                    <Button size="small" onClick={() => navigate('/my-rentals')}>
                      View All
                    </Button>
                  )}
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Available Cars Preview */}
      <Card>
        <CardContent>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <Typography variant="h6">
              Available Cars
            </Typography>
            <Button onClick={() => navigate('/cars')}>
              View All
            </Button>
          </Box>
          
          {cars.filter(car => car.isAvailable).length === 0 ? (
            <Alert severity="info">
              No cars available at the moment. Please check back later.
            </Alert>
          ) : (
            <Grid container spacing={2}>
              {cars.filter(car => car.isAvailable).slice(0, 3).map((car) => (
                <Grid item xs={12} sm={6} md={4} key={car._id}>
                  <Card variant="outlined">
                    <CardContent>
                      <Typography variant="h6" gutterBottom>
                        {car.model}
                      </Typography>
                      <Typography variant="body2" color="textSecondary" gutterBottom>
                        Car ID: {car.carId}
                      </Typography>
                      <Typography variant="h6" color="primary" gutterBottom>
                        ${car.costPerDay}/day
                      </Typography>
                      <Button
                        size="small"
                        variant="contained"
                        onClick={() => handleRentCar(car._id)}
                        fullWidth
                      >
                        Rent Now
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </CardContent>
      </Card>
    </Container>
  );
};

export default CustomerDashboard;