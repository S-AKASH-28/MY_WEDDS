
const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const mongoose = require('mongoose');

const User = require('../models/User');
const uploadDirectory = path.join(__dirname, '..', 'uploads');

if (!fs.existsSync(uploadDirectory)) {
  fs.mkdirSync(uploadDirectory, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, callback) => {
    callback(null, uploadDirectory);
  },
  filename: (req, file, callback) => {
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname).toLowerCase()}`;
    callback(null, uniqueName);
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: 50 * 1024 * 1024
  },
  fileFilter: (req, file, callback) => {
    if (file.mimetype.startsWith('image/') || file.mimetype.startsWith('video/')) {
      callback(null, true);
    } else {
      callback(new Error('Only image and video files are allowed.'));
    }
  }
});

const { protect, authorize } = require('../middleware/authMiddleware');

// Get logged-in user's profile
router.get('/me', protect, (req, res) => {
  res.json({
    message: 'User authenticated successfully',
    user: req.user
  });
});


// Get verified, active event teams for public browsing
router.get('/public-teams', async (req, res) => {
  try {
    const teams = await User.find({
      role: 'team',
      accountStatus: 'active',
      verificationStatus: 'verified'
    }).select(
      'name teamName phone businessLocation category experience startingPrice description services gallery verificationStatus'
    );

    res.json({ teams });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch event teams.'
    });
  }
});

// Get logged-in client's favourite teams
router.get('/favourites', protect, authorize('client'), async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate({
        path: 'favourites',
        match: {
          role: 'team',
          accountStatus: 'active',
          verificationStatus: 'verified'
        },
        select: 'name teamName phone businessLocation category startingPrice description gallery'
      });

    res.json({ favourites: user.favourites });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch favourites' });
  }
});

// Add a team to favourites
router.post('/favourites/:teamId', protect, authorize('client'), async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.teamId)) {
      return res.status(400).json({ message: 'Invalid team ID' });
    }

    const team = await User.findOne({
      _id: req.params.teamId,
      role: 'team',
      accountStatus: 'active',
      verificationStatus: 'verified'
    });

    if (!team) {
      return res.status(404).json({ message: 'Team not found' });
    }

    await User.findByIdAndUpdate(req.user._id, {
      $addToSet: { favourites: team._id }
    });

    res.json({ message: 'Team added to favourites' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to add favourite' });
  }
});

// Remove a team from favourites
router.delete('/favourites/:teamId', protect, authorize('client'), async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.user._id, {
      $pull: { favourites: req.params.teamId }
    });

    res.json({ message: 'Team removed from favourites' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to remove favourite' });
  }
});

// Get logged-in team's business profile
router.get('/business-profile', protect, authorize('team'), async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'Team not found' });
    }

    res.json({ user });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch business profile' });
  }
});

// Update logged-in team's business profile
router.put('/business-profile', protect, authorize('team'), async (req, res) => {
  try {
    const {
      teamName,
      phone,
      businessLocation,
      category,
      experience,
      startingPrice,
      description
    } = req.body;

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: 'Team not found' });
    }

    user.teamName = teamName || user.teamName;
    user.phone = phone ?? user.phone;
    user.businessLocation = businessLocation ?? user.businessLocation;
    user.category = category ?? user.category;
    user.experience = experience ?? user.experience;
    user.startingPrice = startingPrice ?? user.startingPrice;
    user.description = description ?? user.description;

    await user.save();

    res.json({
      message: 'Business profile updated successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        teamName: user.teamName,
        businessLocation: user.businessLocation,
        category: user.category,
        experience: user.experience,
        startingPrice: user.startingPrice,
        description: user.description,
        verificationStatus: user.verificationStatus
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update business profile' });
  }
});

// Get team's services
router.get('/services', protect, authorize('team'), async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('services');

    res.json({ services: user.services });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch services' });
  }
});

// Add a service
router.post('/services', protect, authorize('team'), async (req, res) => {
  try {
    const { name, description, price } = req.body;

    if (!name || price === undefined || Number(price) < 0) {
      return res.status(400).json({ message: 'Valid service name and price are required' });
    }

    const user = await User.findById(req.user._id);

    user.services.push({
      name,
      description,
      price: Number(price),
      available: true
    });

    await user.save();

    res.status(201).json({
      message: 'Service added successfully',
      services: user.services
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to add service' });
  }
});

// Update service availability
router.patch('/services/:serviceId', protect, authorize('team'), async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const service = user.services.id(req.params.serviceId);

    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    service.available = req.body.available;

    await user.save();

    res.json({
      message: 'Service updated successfully',
      services: user.services
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update service' });
  }
});

// Delete service
router.delete('/services/:serviceId', protect, authorize('team'), async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const service = user.services.id(req.params.serviceId);

    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    service.deleteOne();
    await user.save();

    res.json({
      message: 'Service deleted successfully',
      services: user.services
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete service' });
  }
});

// Get team's gallery
router.get('/gallery', protect, authorize('team'), async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('gallery');
    res.json({ gallery: user.gallery });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch gallery' });
  }
});

// Upload gallery media
router.post(
  '/gallery',
  protect,
  authorize('team'),
  upload.single('media'),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: 'Please select a media file' });
      }

      const { title, category, description } = req.body;

      if (!title) {
        fs.unlinkSync(req.file.path);
        return res.status(400).json({ message: 'Media title is required' });
      }

      const user = await User.findById(req.user._id);

      user.gallery.push({
        title,
        category: category || 'Wedding',
        description: description || '',
        type: req.file.mimetype.startsWith('image/') ? 'image' : 'video',
        url: `/uploads/${req.file.filename}`,
        fileName: req.file.originalname
      });

      await user.save();

      res.status(201).json({
        message: 'Media uploaded successfully',
        gallery: user.gallery
      });
    } catch (error) {
      if (req.file && fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }

      res.status(500).json({ message: 'Failed to upload media' });
    }
  }
);

// Delete gallery media
router.delete('/gallery/:mediaId', protect, authorize('team'), async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const media = user.gallery.id(req.params.mediaId);

    if (!media) {
      return res.status(404).json({ message: 'Media not found' });
    }

    const filename = path.basename(media.url);
    const filePath = path.join(uploadDirectory, filename);

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    media.deleteOne();
    await user.save();

    res.json({
      message: 'Media deleted successfully',
      gallery: user.gallery
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete media' });
  }
});

// Client-only test route
router.get('/client-only', protect, authorize('client'), (req, res) => {
  res.json({ message: 'Welcome, Client!' });
});

// Event Team-only test route
router.get('/team-only', protect, authorize('team'), (req, res) => {
  res.json({ message: 'Welcome, Event Team!' });
});

module.exports = router;
