const express = require('express');
const router = express.Router();
const {
  getCars,
  getFeaturedCars,
  getCarById,
  createCar,
  updateCar,
  deleteCar,
  updateAvailability,
} = require('../controllers/car.controller');
const { protect, adminOnly } = require('../middlewares/auth.middleware');

// public
router.get('/', getCars);
router.get('/featured', getFeaturedCars); // must be before /:id
router.get('/:id', getCarById);

// admin only
router.post('/', protect, adminOnly, createCar);
router.put('/:id', protect, adminOnly, updateCar);
router.delete('/:id', protect, adminOnly, deleteCar);
router.patch('/:id/availability', protect, adminOnly, updateAvailability);

module.exports = router;
