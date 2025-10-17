import React, { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Box,
  Chip,
  CircularProgress,
  Alert
} from '@mui/material';
import { DirectionsCar, AttachMoney, CalendarToday } from '@mui/icons-material';
import { useCars } from '../contexts/CarContext';
import { useAuth } from '../contexts/AuthContext';
import { rentalService } from '../services/rentalService';

const CarList = () => {
  const { cars, loading, fetchCars } = useCars();
  const { user } = useAuth();
  const [renting, setRenting] = useState({});
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCars(true); // Only fetch available cars
  }, [fetchCars]);

  const handleRentCar = async (carId) => {
    if (!user) {
      setError('Please login to rent a car');
      return;
    }

    setRenting(prev => ({ ...prev, [carId]: true }));
    setError('');

    try {
      const customerInfo = user.customerInfo || {};
      
      // If customer info is not complete, prompt user
      if (!customerInfo.name || !customerInfo.customerId || !customerInfo.mobileNumber) {
        const name = prompt('Enter your full name:');
        const customerId = prompt('Enter your customer ID:');
        const mobileNumber = prompt('Enter your mobile number:');
        
        if (!name || !customerId || !mobileNumber) {
          setError('All customer information is required');
          return;
        }
        
        customerInfo.name = name;
        customerInfo.customerId = customerId;
        customerInfo.mobileNumber = mobileNumber;
      }

      const rentDays = prompt('Enter number of days to rent (1-60):');
      const days = parseInt(rentDays);
      
      if (!days || days < 1 || days > 60) {
        setError('Please enter a valid number of days (1-60)');
        return;
      }

      await rentalService.rentCar({
        carId,
        rentDays: days,
        customerInfo
      });

      // Refresh cars list
      fetchCars(true);
      setError('');
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to rent car');
    } finally {
      setRenting(prev => ({ ...prev, [carId]: false }));
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Available Cars
      </Typography>
      
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {cars.length === 0 ? (
        <Box textAlign="center" py={4}>
          <DirectionsCar sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" color="text.secondary">
            No cars available at the moment
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {cars.map((car) => (
            <Grid item xs={12} sm={6} md={4} key={car._id}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.2s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 4
                  }
                }}
              >
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box display="flex" alignItems="center" mb={2}>
                    <DirectionsCar sx={{ mr: 1, color: 'primary.main' }} />
                    <Typography variant="h6" component="h2">
                      {car.model}
                    </Typography>
                  </Box>
                  
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Car ID: {car.carId}
                  </Typography>
                  
                  {car.description && (
                    <Typography variant="body2" sx={{ mb: 2 }}>
                      {car.description}
                    </Typography>
                  )}
                  
                  <Box display="flex" alignItems="center" mb={1}>
                    <AttachMoney sx={{ mr: 0.5, color: 'success.main' }} />
                    <Typography variant="h6" color="success.main">
                      ${car.costPerDay}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ ml: 0.5 }}>
                      /day
                    </Typography>
                  </Box>
                  
                  <Box display="flex" alignItems="center">
                    <Chip
                      label={car.isAvailable ? 'Available' : 'Rented'}
                      color={car.isAvailable ? 'success' : 'error'}
                      size="small"
                    />
                  </Box>
                </CardContent>
                
                <CardActions>
                  <Button
                    size="small"
                    variant="contained"
                    fullWidth
                    onClick={() => handleRentCar(car._id)}
                    disabled={!car.isAvailable || renting[car._id]}
                    startIcon={renting[car._id] ? <CircularProgress size={16} /> : <CalendarToday />}
                  >
                    {renting[car._id] ? 'Renting...' : car.isAvailable ? 'Rent Car' : 'Not Available'}
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default CarList;