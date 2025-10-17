import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Chip
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  DirectionsCar,
  People,
  AttachMoney,
  TrendingUp
} from '@mui/icons-material';
import { useCars } from '../contexts/CarContext';
import { rentalService } from '../services/rentalService';

const AdminDashboard = () => {
  const { cars, loading, fetchCars, addCar, updateCar, deleteCar } = useCars();
  const [rentals, setRentals] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingCar, setEditingCar] = useState(null);
  const [formData, setFormData] = useState({
    model: '',
    carId: '',
    costPerDay: '',
    description: '',
    image: ''
  });

  useEffect(() => {
    fetchCars();
    fetchRentals();
  }, [fetchCars]);

  const fetchRentals = async () => {
    try {
      const data = await rentalService.getAllRentals();
      setRentals(data);
    } catch (error) {
      console.error('Error fetching rentals:', error);
    }
  };

  const handleOpen = (car = null) => {
    if (car) {
      setEditingCar(car);
      setFormData({
        model: car.model,
        carId: car.carId,
        costPerDay: car.costPerDay,
        description: car.description || '',
        image: car.image || ''
      });
    } else {
      setEditingCar(null);
      setFormData({
        model: '',
        carId: '',
        costPerDay: '',
        description: '',
        image: ''
      });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingCar(null);
    setFormData({
      model: '',
      carId: '',
      costPerDay: '',
      description: '',
      image: ''
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const result = editingCar 
      ? await updateCar(editingCar._id, formData)
      : await addCar(formData);
    
    if (result.success) {
      handleClose();
      fetchCars();
    }
  };

  const handleDelete = async (carId) => {
    if (window.confirm('Are you sure you want to delete this car?')) {
      const result = await deleteCar(carId);
      if (result.success) {
        fetchCars();
      }
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const stats = [
    {
      title: 'Total Cars',
      value: cars.length,
      icon: <DirectionsCar sx={{ fontSize: 40, color: 'primary.main' }} />,
      color: 'primary.main'
    },
    {
      title: 'Available Cars',
      value: cars.filter(car => car.isAvailable).length,
      icon: <DirectionsCar sx={{ fontSize: 40, color: 'success.main' }} />,
      color: 'success.main'
    },
    {
      title: 'Rented Cars',
      value: cars.filter(car => !car.isAvailable).length,
      icon: <People sx={{ fontSize: 40, color: 'warning.main' }} />,
      color: 'warning.main'
    },
    {
      title: 'Total Rentals',
      value: rentals.length,
      icon: <TrendingUp sx={{ fontSize: 40, color: 'info.main' }} />,
      color: 'info.main'
    }
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
        <Typography variant="h4" component="h1">
          Admin Dashboard
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => handleOpen()}
        >
          Add Car
        </Button>
      </Box>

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

      {/* Cars Table */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Car Management
          </Typography>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Model</TableCell>
                  <TableCell>Car ID</TableCell>
                  <TableCell>Cost/Day</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {cars.map((car) => (
                  <TableRow key={car._id}>
                    <TableCell>{car.model}</TableCell>
                    <TableCell>{car.carId}</TableCell>
                    <TableCell>${car.costPerDay}</TableCell>
                    <TableCell>
                      <Chip
                        label={car.isAvailable ? 'Available' : 'Rented'}
                        color={car.isAvailable ? 'success' : 'error'}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <IconButton
                        color="primary"
                        onClick={() => handleOpen(car)}
                      >
                        <Edit />
                      </IconButton>
                      <IconButton
                        color="error"
                        onClick={() => handleDelete(car._id)}
                      >
                        <Delete />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Rentals Table */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Recent Rentals
          </Typography>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Customer</TableCell>
                  <TableCell>Car Model</TableCell>
                  <TableCell>Rent Days</TableCell>
                  <TableCell>Total Cost</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rentals.slice(0, 10).map((rental) => (
                  <TableRow key={rental._id}>
                    <TableCell>{rental.customerInfo?.name || 'N/A'}</TableCell>
                    <TableCell>{rental.car?.model || 'N/A'}</TableCell>
                    <TableCell>{rental.rentDays}</TableCell>
                    <TableCell>${rental.totalCost}</TableCell>
                    <TableCell>
                      <Chip
                        label={rental.status}
                        color={rental.status === 'active' ? 'success' : 'default'}
                        size="small"
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Add/Edit Car Dialog */}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingCar ? 'Edit Car' : 'Add New Car'}
        </DialogTitle>
        <form onSubmit={handleSubmit}>
          <DialogContent>
            <TextField
              autoFocus
              margin="dense"
              name="model"
              label="Car Model"
              fullWidth
              variant="outlined"
              value={formData.model}
              onChange={handleChange}
              required
            />
            <TextField
              margin="dense"
              name="carId"
              label="Car ID"
              type="number"
              fullWidth
              variant="outlined"
              value={formData.carId}
              onChange={handleChange}
              required
            />
            <TextField
              margin="dense"
              name="costPerDay"
              label="Cost Per Day"
              type="number"
              fullWidth
              variant="outlined"
              value={formData.costPerDay}
              onChange={handleChange}
              required
            />
            <TextField
              margin="dense"
              name="description"
              label="Description"
              fullWidth
              variant="outlined"
              multiline
              rows={3}
              value={formData.description}
              onChange={handleChange}
            />
            <TextField
              margin="dense"
              name="image"
              label="Image URL"
              fullWidth
              variant="outlined"
              value={formData.image}
              onChange={handleChange}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Cancel</Button>
            <Button type="submit" variant="contained">
              {editingCar ? 'Update' : 'Add'} Car
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Container>
  );
};

export default AdminDashboard;