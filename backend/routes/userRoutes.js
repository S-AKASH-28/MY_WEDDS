
const express = require('express')
const router = express.Router()

const { protect, authorize } = require('../middleware/authMiddleware')

// Get logged-in user's profile
router.get('/me', protect, (req, res) => {
  res.json({
    message: 'User authenticated successfully',
    user: req.user
  })
})

// Client-only test route
router.get('/client-only', protect, authorize('client'), (req, res) => {
  res.json({ message: 'Welcome, Client!' })
})

// Event Team-only test route
router.get('/team-only', protect, authorize('team'), (req, res) => {
  res.json({ message: 'Welcome, Event Team!' })
})

module.exports = router
