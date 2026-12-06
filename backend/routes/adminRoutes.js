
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

// GET ALL BOOKINGS
router.get('/bookings', async (req, res) => {
  try {
    const bookings = await Booking.find()
      .sort({ createdAt: -1 })
      .populate('clientId', 'name email phone')
      .lean();

    res.json(bookings);
  } catch (error) {
    console.error('Admin bookings error:', error);
    res.status(500).json({
      message: 'Failed to load bookings'
    });
  }
});

// GET ALL CLIENTS
router.get('/clients', async (req, res) => {
  try {
    const clients = await User.find({ role: 'client' })
      .select('-password')
      .sort({ createdAt: -1 })
      .lean();

    res.json(clients);
  } catch (error) {
    console.error('Admin clients error:', error);
    res.status(500).json({ message: 'Failed to load clients' });
  }
});

// UPDATE USER ACCOUNT STATUS
router.patch('/users/:id/status', async (req, res) => {
  try {
    const { status } = req.body;

    if (!['active', 'suspended', 'inactive'].includes(status)) {
      return res.status(400).json({
        message: 'Invalid account status'
      });
    }

    const user = await User.findOne({
      _id: req.params.id,
      role: { $in: ['team', 'client'] }
    });

    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      });
    }

    if (user.role === 'team' && !['active', 'suspended'].includes(status)) {
      return res.status(400).json({
        message: 'Invalid status for event team'
      });
    }

    if (user.role === 'client' && !['active', 'inactive'].includes(status)) {
      return res.status(400).json({
        message: 'Invalid status for client'
      });
    }

    user.accountStatus = status;
    await user.save();

    res.json({
      message: 'Account status updated successfully',
      user: {
        id: user._id,
        accountStatus: user.accountStatus
      }
    });
  } catch (error) {
    console.error('Account status update error:', error);
    res.status(500).json({
      message: 'Failed to update account status'
    });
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
