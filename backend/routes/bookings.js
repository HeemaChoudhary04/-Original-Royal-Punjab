const express = require('express');
const router = express.Router();
const { createBooking, getBookings } = require('../controllers/bookingController');
const { protect } = require('../middleware/authMiddleware');

// @route   POST /api/bookings
router.post('/', createBooking);

// @route   GET /api/bookings
router.get('/', protect, getBookings);

module.exports = router;
