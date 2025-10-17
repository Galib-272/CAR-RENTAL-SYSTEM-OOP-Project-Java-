import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Menu,
  MenuItem
} from '@mui/material';
import { AccountCircle, DirectionsCar } from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    handleClose();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <AppBar position="static">
      <Toolbar>
        <DirectionsCar sx={{ mr: 2 }} />
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Car Rental System
        </Typography>
        
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            color="inherit"
            onClick={() => navigate('/')}
            sx={{ fontWeight: isActive('/') ? 'bold' : 'normal' }}
          >
            Home
          </Button>
          
          <Button
            color="inherit"
            onClick={() => navigate('/cars')}
            sx={{ fontWeight: isActive('/cars') ? 'bold' : 'normal' }}
          >
            Cars
          </Button>

          {user ? (
            <>
              {user.role === 'admin' && (
                <Button
                  color="inherit"
                  onClick={() => navigate('/admin')}
                  sx={{ fontWeight: isActive('/admin') ? 'bold' : 'normal' }}
                >
                  Admin
                </Button>
              )}
              
              <Button
                color="inherit"
                onClick={() => navigate('/dashboard')}
                sx={{ fontWeight: isActive('/dashboard') ? 'bold' : 'normal' }}
              >
                Dashboard
              </Button>
              
              <Button
                color="inherit"
                onClick={() => navigate('/my-rentals')}
                sx={{ fontWeight: isActive('/my-rentals') ? 'bold' : 'normal' }}
              >
                My Rentals
              </Button>

              <IconButton
                size="large"
                aria-label="account of current user"
                aria-controls="menu-appbar"
                aria-haspopup="true"
                onClick={handleMenu}
                color="inherit"
              >
                <AccountCircle />
              </IconButton>
              <Menu
                id="menu-appbar"
                anchorEl={anchorEl}
                anchorOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                keepMounted
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                open={Boolean(anchorEl)}
                onClose={handleClose}
              >
                <MenuItem onClick={handleLogout}>Logout</MenuItem>
              </Menu>
            </>
          ) : (
            <>
              <Button
                color="inherit"
                onClick={() => navigate('/login')}
                sx={{ fontWeight: isActive('/login') ? 'bold' : 'normal' }}
              >
                Login
              </Button>
              <Button
                color="inherit"
                onClick={() => navigate('/register')}
                sx={{ fontWeight: isActive('/register') ? 'bold' : 'normal' }}
              >
                Register
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;