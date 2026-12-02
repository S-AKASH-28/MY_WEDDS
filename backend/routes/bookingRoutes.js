
const express = require('express');
const mongoose = require('mongoose');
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

    console.log(
      'Booking saved:',
      booking._id,
      'Database:',
      Booking.db.name,
      'Collection:',
      Booking.collection.name
    );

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
// Cancel a booking (Client only)
router.patch('/:id/cancel', protect, authorize('client'), async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid booking ID.'
      });
    }

    const booking = await Booking.findOne({
      _id: req.params.id,
      clientId: req.user._id,
      status: { $in: ['Pending', 'Accepted'] }
    });

    if (!booking) {
      return res.status(404).json({
        message: 'Booking not found or cannot be cancelled.'
      });
    }

    booking.status = 'Cancelled';
    await booking.save();

    res.json({
      message: 'Booking cancelled successfully.',
      booking
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to cancel booking.'
    });
  }
});

// Get booking requests belonging to the logged-in team
router.get('/team-requests', protect, authorize('team'), async (req, res) => {
  try {
    if (!req.user.teamName) {
      return res.status(400).json({
        message: 'Your team name is not registered.'
      });
    }

    const bookings = await Booking.find({
  teamName: req.user.teamName
})
  .populate('clientId', 'name email')
  .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch team booking requests.'
    });
  }
});

// Accept or reject a booking request (Team only)
router.patch('/:id/status', protect, authorize('team'), async (req, res) => {
  try {
    const { status } = req.body;

    if (!['Accepted', 'Rejected'].includes(status)) {
      return res.status(400).json({
        message: 'Invalid booking status.'
      });
    }

    if (!req.user.teamName) {
      return res.status(400).json({
        message: 'Your team name is not registered.'
      });
    }

    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid booking ID.'
      });
    }

    const booking = await Booking.findOne({
      _id: req.params.id,
      teamName: req.user.teamName,
      status: 'Pending'
    });

    if (!booking) {
      return res.status(404).json({
        message: 'Pending booking request not found.'
      });
    }

    booking.status = status;
    await booking.save();

    res.json({
      message: `Booking request ${status.toLowerCase()} successfully.`,
      booking
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to update booking status.'
    });
  }
});

module.exports = router;
