
const express = require('express');
const router = express.Router();

const Booking = require('../models/Booking');
const { protect, authorize } = require('../middleware/authMiddleware');

// Create a booking enquiry (Client only)
router.post('/', protect, authorize('client'), async (req, res) => {
  try {
    const {
      teamId,
      teamName,
      eventType,
      eventDate,
      eventLocation,
      guests,
      budget,
      requirements
    } = req.body;

    const booking = await Booking.create({
      clientId: req.user._id,
      teamId,
      teamName,
      eventType,
      eventDate,
      eventLocation,
      guests,
      budget,
      requirements
    });

    res.status(201).json({
      message: 'Booking enquiry submitted successfully!',
      booking
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to submit booking enquiry.',
      error: error.message
    });
  }
});

// Get bookings belonging to the logged-in client
router.get('/my-bookings', protect, authorize('client'), async (req, res) => {
  try {
    const bookings = await Booking.find({
      clientId: req.user._id
    }).sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch bookings.'
    });
  }
});

module.exports = router;
