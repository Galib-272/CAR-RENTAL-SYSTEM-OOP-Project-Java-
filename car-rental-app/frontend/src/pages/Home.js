import React from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Grid,
  Button,
  Paper
} from '@mui/material';
import {
  DirectionsCar,
  AdminPanelSettings,
  PersonAdd,
  CarRental
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Home = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const features = [
    {
      icon: <DirectionsCar sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Browse Cars',
      description: 'Explore our wide selection of vehicles available for rent',
      action: 'View Cars',
      onClick: () => navigate('/cars')
    },
    {
      icon: <CarRental sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Rent a Car',
      description: 'Book your perfect car for your next trip',
      action: user ? 'Go to Dashboard' : 'Get Started',
      onClick: () => navigate(user ? '/dashboard' : '/register')
    },
    {
      icon: <AdminPanelSettings sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Admin Panel',
      description: 'Manage cars and view rental statistics',
      action: 'Admin Login',
      onClick: () => navigate('/login')
    }
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Paper
        sx={{
          background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
          color: 'white',
          py: 8,
          mb: 4
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h2" component="h1" gutterBottom align="center">
            Welcome to Car Rental System
          </Typography>
          <Typography variant="h5" align="center" sx={{ mb: 4, opacity: 0.9 }}>
            Find and rent the perfect car for your journey
          </Typography>
          <Box display="flex" justifyContent="center" gap={2}>
            <Button
              variant="contained"
              size="large"
              sx={{ bgcolor: 'white', color: 'primary.main', '&:hover': { bgcolor: 'grey.100' } }}
              onClick={() => navigate('/cars')}
            >
              Browse Cars
            </Button>
            {!user && (
              <Button
                variant="outlined"
                size="large"
                sx={{ borderColor: 'white', color: 'white', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}
                onClick={() => navigate('/register')}
              >
                Sign Up
              </Button>
            )}
          </Box>
        </Container>
      </Paper>

      {/* Features Section */}
      <Container maxWidth="lg">
        <Typography variant="h4" component="h2" align="center" gutterBottom>
          Why Choose Our Service?
        </Typography>
        <Typography variant="body1" align="center" color="text.secondary" sx={{ mb: 4 }}>
          We provide the best car rental experience with modern technology and excellent customer service
        </Typography>

        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} md={4} key={index}>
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
                <CardContent sx={{ flexGrow: 1, textAlign: 'center', p: 3 }}>
                  <Box sx={{ mb: 2 }}>
                    {feature.icon}
                  </Box>
                  <Typography variant="h5" component="h3" gutterBottom>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                    {feature.description}
                  </Typography>
                  <Button
                    variant="contained"
                    onClick={feature.onClick}
                    fullWidth
                  >
                    {feature.action}
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* About Section */}
        <Box sx={{ mt: 8, textAlign: 'center' }}>
          <Typography variant="h4" component="h2" gutterBottom>
            About Our System
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
            Our Car Rental Management System provides a seamless experience for both customers and administrators. 
            Built with modern web technologies, it offers real-time car availability, easy booking, and comprehensive management tools.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Home;