
const express = require('express');
const router = express.Router();

const User = require('../models/User');
const Booking = require('../models/Booking');
const { protect, authorize } = require('../middleware/authMiddleware');

// All routes below are for admins only
router.use(protect, authorize('admin'));

// GET ADMIN DASHBOARD STATISTICS
router.get('/stats', async (req, res) => {
  try {
    const [totalTeams, totalClients, pendingVerifications, totalBookings] =
      await Promise.all([
        User.countDocuments({ role: 'team' }),
        User.countDocuments({ role: 'client' }),
        User.countDocuments({
          role: 'team',
          $or: [
            { verificationStatus: 'pending' },
            { verificationStatus: { $exists: false } }
          ]
        }),
        Booking.countDocuments()
      ]);

    res.json({
      totalTeams,
      totalClients,
      pendingVerifications,
      totalBookings
    });
  } catch (error) {
    console.error('Admin stats error:', error);
    res.status(500).json({ message: 'Failed to load dashboard statistics' });
  }
});

// GET ALL EVENT TEAM APPLICATIONS
router.get('/teams', async (req, res) => {
  try {
    const teams = await User.find({ role: 'team' })
      .select('-password')
      .sort({ createdAt: -1 })
      .lean();

    const formattedTeams = teams.map(team => ({
      ...team,
      verificationStatus: team.verificationStatus || 'pending'
    }));

    res.json(formattedTeams);
  } catch (error) {
    console.error('Admin teams error:', error);
    res.status(500).json({ message: 'Failed to load team applications' });
  }
});

// UPDATE TEAM VERIFICATION STATUS
router.patch('/teams/:id/verification', async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      'pending',
      'verified',
      'rejected',
      'more-info-required'
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: 'Invalid verification status'
      });
    }

    const team = await User.findOneAndUpdate(
      { _id: req.params.id, role: 'team' },
      { verificationStatus: status },
      { new: true, runValidators: true }
    ).select('-password');

    if (!team) {
      return res.status(404).json({
        message: 'Event team not found'
      });
    }

    res.json({
      message: 'Verification status updated successfully',
      team
    });
  } catch (error) {
    console.error('Verification update error:', error);
    res.status(500).json({
      message: 'Failed to update verification status'
    });
  }
});

module.exports = router;
