const express = require('express');
const { body, validationResult } = require('express-validator');
const Car = require('../models/Car');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// Get all cars (available and all)
router.get('/', async (req, res) => {
  try {
    const { available } = req.query;
    let query = {};
    
    if (available === 'true') {
      query.isAvailable = true;
    }

    const cars = await Car.find(query).sort({ createdAt: -1 });
    res.json(cars);
  } catch (error) {
    console.error('Get cars error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single car
router.get('/:id', async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }
    res.json(car);
  } catch (error) {
    console.error('Get car error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add new car (Admin only)
router.post('/', [
  auth,
  adminAuth,
  body('model').notEmpty().withMessage('Car model is required'),
  body('carId').isNumeric().withMessage('Car ID must be a number'),
  body('costPerDay').isNumeric().withMessage('Cost per day must be a number'),
  body('description').optional().isString()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { model, carId, costPerDay, description = '', image = '' } = req.body;

    // Check if car ID already exists
    const existingCar = await Car.findOne({ carId });
    if (existingCar) {
      return res.status(400).json({ message: 'Car with this ID already exists' });
    }

    const car = new Car({
      model,
      carId,
      costPerDay,
      description,
      image
    });

    await car.save();
    res.status(201).json({ message: 'Car added successfully', car });
  } catch (error) {
    console.error('Add car error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update car (Admin only)
router.put('/:id', [
  auth,
  adminAuth,
  body('model').optional().notEmpty().withMessage('Car model cannot be empty'),
  body('carId').optional().isNumeric().withMessage('Car ID must be a number'),
  body('costPerDay').optional().isNumeric().withMessage('Cost per day must be a number')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const car = await Car.findById(req.params.id);
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }

    const { model, carId, costPerDay, description, image, isAvailable } = req.body;

    // Check if new car ID conflicts with existing cars
    if (carId && carId !== car.carId) {
      const existingCar = await Car.findOne({ carId, _id: { $ne: req.params.id } });
      if (existingCar) {
        return res.status(400).json({ message: 'Car with this ID already exists' });
      }
    }

    Object.assign(car, req.body);
    await car.save();

    res.json({ message: 'Car updated successfully', car });
  } catch (error) {
    console.error('Update car error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete car (Admin only)
router.delete('/:id', [auth, adminAuth], async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }

    await Car.findByIdAndDelete(req.params.id);
    res.json({ message: 'Car deleted successfully' });
  } catch (error) {
    console.error('Delete car error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;