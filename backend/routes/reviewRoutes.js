
const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();

const Review = require('../models/Review');
const Booking = require('../models/Booking');
const { protect, authorize } = require('../middleware/authMiddleware');

// Submit a review (Client only)
router.post('/', protect, authorize('client'), async (req, res) => {
  try {
    const { bookingId, rating, comment } = req.body;

    if (!mongoose.isValidObjectId(bookingId)) {
      return res.status(400).json({
        message: 'Invalid booking ID.'
      });
    }

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return res.status(400).json({
        message: 'Rating must be between 1 and 5.'
      });
    }

    if (!comment || !comment.trim()) {
      return res.status(400).json({
        message: 'Please write a review.'
      });
    }

    const booking = await Booking.findOne({
      _id: bookingId,
      clientId: req.user._id,
      status: 'Completed',
      teamUserId: { $exists: true, $ne: null }
    });

    if (!booking) {
      return res.status(404).json({
        message: 'Completed booking not found or unavailable for review.'
      });
    }

    const existingReview = await Review.findOne({ bookingId });

    if (existingReview) {
      return res.status(409).json({
        message: 'You have already reviewed this booking.'
      });
    }

    const review = await Review.create({
      bookingId,
      clientId: req.user._id,
      teamUserId: booking.teamUserId,
      rating,
      comment: comment.trim()
    });

    res.status(201).json({
      message: 'Review submitted successfully!',
      review
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: 'You have already reviewed this booking.'
      });
    }

    console.error('Review submission error:', error);

    res.status(500).json({
      message: 'Failed to submit review.'
    });
  }
});

// Get reviews belonging to the logged-in team
router.get('/team-reviews', protect, authorize('team'), async (req, res) => {
  try {
    const reviews = await Review.find({
      teamUserId: req.user._id
    })
      .populate('clientId', 'name')
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (error) {
    console.error('Team reviews error:', error);

    res.status(500).json({
      message: 'Failed to fetch reviews.'
    });
  }
});

// Get reviews of a particular team (Client only)
router.get('/public/:teamId', protect, authorize('client'), async (req, res) => {
  try {
    const { teamId } = req.params;

    if (!mongoose.isValidObjectId(teamId)) {
      return res.status(400).json({
        message: 'Invalid team ID.'
      });
    }

    const reviews = await Review.find({
      teamUserId: teamId
    })
      .populate('clientId', 'name')
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (error) {
    console.error('Public reviews error:', error);

    res.status(500).json({
      message: 'Failed to fetch team reviews.'
    });
  }
});

// Check whether a booking has already been reviewed
router.get('/my-reviews', protect, authorize('client'), async (req, res) => {
  try {
    const reviews = await Review.find({
      clientId: req.user._id
    }).select('bookingId');

    res.json(reviews);
  } catch (error) {
    console.error('My reviews error:', error);

    res.status(500).json({
      message: 'Failed to fetch your reviews.'
    });
  }
});

module.exports = router;
