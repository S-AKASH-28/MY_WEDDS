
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
    favourites: [
  {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
],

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

        businessLocation: {
      type: String,
      default: ''
    },

    category: {
      type: String,
      default: 'Wedding Decoration'
    },

    startingPrice: {
      type: Number,
      default: 0
    },

    description: {
      type: String,
      default: ''
    },

        services: [
      {
        name: {
          type: String,
          required: true
        },
        description: {
          type: String,
          default: ''
        },
        price: {
          type: Number,
          default: 0
        },
        available: {
          type: Boolean,
          default: true
        }
      }
    ],

        gallery: [
      {
        title: {
          type: String,
          required: true
        },
        category: {
          type: String,
          default: 'Wedding'
        },
        description: {
          type: String,
          default: ''
        },
        type: {
          type: String,
          enum: ['image', 'video'],
          required: true
        },
        url: {
          type: String,
          required: true
        },
        fileName: {
          type: String,
          default: ''
        }
      }
    ],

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
