
const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    // New bookings use the real MongoDB team account ID.
    teamUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },

    // Kept for compatibility with older bookings.
    teamId: {
      type: Number,
      default: null
    },

    teamName: {
      type: String,
      required: true
    },

    eventType: {
      type: String,
      required: true
    },

    eventDate: {
      type: Date,
      required: true
    },

    eventLocation: {
      type: String,
      required: true
    },

    guests: {
      type: Number,
      required: true,
      min: 1
    },

    budget: {
      type: Number,
      required: true,
      min: 1
    },

    requirements: {
      type: String,
      default: ''
    },

    status: {
      type: String,
      enum: ['Pending', 'Accepted', 'Rejected', 'Cancelled', 'Completed'],
      default: 'Pending'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);
