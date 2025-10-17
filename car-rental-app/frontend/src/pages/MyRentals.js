import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Chip,
  Alert,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import {
  DirectionsCar,
  CalendarToday,
  AttachMoney,
  CheckCircle,
  Cancel
} from '@mui/icons-material';
import { rentalService } from '../services/rentalService';
import { useAuth } from '../contexts/AuthContext';

const MyRentals = () => {
  const { user } = useAuth();
  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState({});
  const [confirmDialog, setConfirmDialog] = useState({ open: false, rental: null, action: '' });

  useEffect(() => {
    fetchRentals();
  }, []);

  const fetchRentals = async () => {
    try {
      const data = await rentalService.getMyRentals();
      setRentals(data);
    } catch (error) {
      console.error('Error fetching rentals:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReturnCar = async (rentalId) => {
    setActionLoading(prev => ({ ...prev, [rentalId]: true }));
    try {
      await rentalService.returnCar(rentalId);
      await fetchRentals();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to return car');
    } finally {
      setActionLoading(prev => ({ ...prev, [rentalId]: false }));
    }
  };

  const handleCancelRental = async (rentalId) => {
    setActionLoading(prev => ({ ...prev, [rentalId]: true }));
    try {
      await rentalService.cancelRental(rentalId);
      await fetchRentals();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to cancel rental');
    } finally {
      setActionLoading(prev => ({ ...prev, [rentalId]: false }));
    }
  };

  const openConfirmDialog = (rental, action) => {
    setConfirmDialog({ open: true, rental, action });
  };

  const closeConfirmDialog = () => {
    setConfirmDialog({ open: false, rental: null, action: '' });
  };

  const confirmAction = () => {
    const { rental, action } = confirmDialog;
    if (action === 'return') {
      handleReturnCar(rental._id);
    } else if (action === 'cancel') {
      handleCancelRental(rental._id);
    }
    closeConfirmDialog();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'success';
      case 'returned': return 'info';
      case 'cancelled': return 'error';
      default: return 'default';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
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
        My Rentals
      </Typography>

      {rentals.length === 0 ? (
        <Box textAlign="center" py={4}>
          <DirectionsCar sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No rentals found
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Start by browsing our available cars and make your first rental!
          </Typography>
        </Box>
      ) : (
        <Card>
          <CardContent>
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Car Model</TableCell>
                    <TableCell>Car ID</TableCell>
                    <TableCell>Rent Days</TableCell>
                    <TableCell>Total Cost</TableCell>
                    <TableCell>Start Date</TableCell>
                    <TableCell>End Date</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {rentals.map((rental) => (
                    <TableRow key={rental._id}>
                      <TableCell>
                        <Box display="flex" alignItems="center">
                          <DirectionsCar sx={{ mr: 1, color: 'primary.main' }} />
                          {rental.car?.model || 'N/A'}
                        </Box>
                      </TableCell>
                      <TableCell>{rental.car?.carId || 'N/A'}</TableCell>
                      <TableCell>
                        <Box display="flex" alignItems="center">
                          <CalendarToday sx={{ mr: 1, fontSize: 16 }} />
                          {rental.rentDays} days
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box display="flex" alignItems="center">
                          <AttachMoney sx={{ mr: 0.5, fontSize: 16 }} />
                          {rental.totalCost}
                        </Box>
                      </TableCell>
                      <TableCell>{formatDate(rental.startDate)}</TableCell>
                      <TableCell>{formatDate(rental.endDate)}</TableCell>
                      <TableCell>
                        <Chip
                          label={rental.status}
                          color={getStatusColor(rental.status)}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        {rental.status === 'active' && (
                          <Box display="flex" gap={1}>
                            <Button
                              size="small"
                              variant="contained"
                              color="success"
                              startIcon={<CheckCircle />}
                              onClick={() => openConfirmDialog(rental, 'return')}
                              disabled={actionLoading[rental._id]}
                            >
                              Return
                            </Button>
                            <Button
                              size="small"
                              variant="outlined"
                              color="error"
                              startIcon={<Cancel />}
                              onClick={() => openConfirmDialog(rental, 'cancel')}
                              disabled={actionLoading[rental._id]}
                            >
                              Cancel
                            </Button>
                          </Box>
                        )}
                        {actionLoading[rental._id] && (
                          <CircularProgress size={20} />
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      )}

      {/* Confirmation Dialog */}
      <Dialog open={confirmDialog.open} onClose={closeConfirmDialog}>
        <DialogTitle>
          Confirm {confirmDialog.action === 'return' ? 'Return' : 'Cancel'} Rental
        </DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to {confirmDialog.action} this rental?
            {confirmDialog.rental && (
              <Box mt={2}>
                <Typography variant="body2" color="text.secondary">
                  Car: {confirmDialog.rental.car?.model} (ID: {confirmDialog.rental.car?.carId})
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Duration: {confirmDialog.rental.rentDays} days
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Cost: ${confirmDialog.rental.totalCost}
                </Typography>
              </Box>
            )}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={closeConfirmDialog}>Cancel</Button>
          <Button
            onClick={confirmAction}
            variant="contained"
            color={confirmDialog.action === 'return' ? 'success' : 'error'}
          >
            {confirmDialog.action === 'return' ? 'Return' : 'Cancel'} Rental
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default MyRentals;