const express = require('express');
const { body, validationResult } = require('express-validator');
const Rental = require('../models/Rental');
const Car = require('../models/Car');
const User = require('../models/User');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// Get all rentals (Admin only)
router.get('/admin', [auth, adminAuth], async (req, res) => {
  try {
    const rentals = await Rental.find()
      .populate('car', 'model carId costPerDay')
      .populate('customer', 'username customerInfo')
      .sort({ createdAt: -1 });
    
    res.json(rentals);
  } catch (error) {
    console.error('Get rentals error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user's rentals
router.get('/my-rentals', auth, async (req, res) => {
  try {
    const rentals = await Rental.find({ customer: req.user._id })
      .populate('car', 'model carId costPerDay image')
      .sort({ createdAt: -1 });
    
    res.json(rentals);
  } catch (error) {
    console.error('Get user rentals error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Rent a car
router.post('/rent', [
  auth,
  body('carId').notEmpty().withMessage('Car ID is required'),
  body('rentDays').isInt({ min: 1, max: 60 }).withMessage('Rent days must be between 1 and 60'),
  body('customerInfo.name').notEmpty().withMessage('Customer name is required'),
  body('customerInfo.customerId').notEmpty().withMessage('Customer ID is required'),
  body('customerInfo.mobileNumber').notEmpty().withMessage('Mobile number is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { carId, rentDays, customerInfo } = req.body;

    // Find the car
    const car = await Car.findById(carId);
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }

    if (!car.isAvailable) {
      return res.status(400).json({ message: 'Car is not available for rent' });
    }

    // Calculate total cost
    const totalCost = car.costPerDay * rentDays;
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + rentDays);

    // Create rental
    const rental = new Rental({
      car: car._id,
      customer: req.user._id,
      customerInfo,
      rentDays,
      totalCost,
      endDate
    });

    await rental.save();

    // Update car availability
    car.isAvailable = false;
    await car.save();

    // Update user customer info if not set
    if (!req.user.customerInfo || Object.keys(req.user.customerInfo).length === 0) {
      req.user.customerInfo = customerInfo;
      await req.user.save();
    }

    res.status(201).json({ 
      message: 'Car rented successfully', 
      rental: await Rental.findById(rental._id).populate('car', 'model carId costPerDay')
    });
  } catch (error) {
    console.error('Rent car error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Return a car
router.post('/return/:rentalId', auth, async (req, res) => {
  try {
    const rental = await Rental.findById(req.params.rentalId)
      .populate('car');
    
    if (!rental) {
      return res.status(404).json({ message: 'Rental not found' });
    }

    if (rental.customer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to return this car' });
    }

    if (rental.status !== 'active') {
      return res.status(400).json({ message: 'Car is already returned or cancelled' });
    }

    // Update rental status
    rental.status = 'returned';
    await rental.save();

    // Make car available again
    const car = await Car.findById(rental.car._id);
    car.isAvailable = true;
    await car.save();

    res.json({ message: 'Car returned successfully', rental });
  } catch (error) {
    console.error('Return car error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Cancel rental
router.post('/cancel/:rentalId', auth, async (req, res) => {
  try {
    const rental = await Rental.findById(req.params.rentalId)
      .populate('car');
    
    if (!rental) {
      return res.status(404).json({ message: 'Rental not found' });
    }

    if (rental.customer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to cancel this rental' });
    }

    if (rental.status !== 'active') {
      return res.status(400).json({ message: 'Rental is already processed' });
    }

    // Update rental status
    rental.status = 'cancelled';
    await rental.save();

    // Make car available again
    const car = await Car.findById(rental.car._id);
    car.isAvailable = true;
    await car.save();

    res.json({ message: 'Rental cancelled successfully', rental });
  } catch (error) {
    console.error('Cancel rental error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;