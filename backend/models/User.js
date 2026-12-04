
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    password: {
      type: String,
      required: true
    },

    role: {
      type: String,
      enum: ['client', 'team', 'admin'],
      required: true
    },

    phone: {
      type: String,
      default: ''
    },

    teamName: {
      type: String,
      trim: true,
      default: ''
    },

    verificationMethod: {
      type: String,
      enum: ['registered', 'independent', ''],
      default: ''
    },

    registrationType: {
      type: String,
      default: ''
    },

    registrationNumber: {
      type: String,
      default: ''
    },

    experience: {
      type: Number,
      default: 0
    },

    verificationStatus: {
      type: String,
      enum: [
        'pending',
        'verified',
        'rejected',
        'more-info-required',
        'not-applicable'
      ],
      default: function () {
        return this.role === 'team' ? 'pending' : 'not-applicable';
      }
    },

    accountStatus: {
      type: String,
      enum: ['active', 'suspended', 'inactive'],
      default: 'active'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
