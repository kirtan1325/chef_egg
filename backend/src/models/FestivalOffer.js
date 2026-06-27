const mongoose = require('mongoose');

const festivalOfferSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Offer title is required'],
      trim: true,
      maxlength: 120
    },
    description: {
      type: String,
      required: [true, 'Offer description is required'],
      trim: true,
      maxlength: 500
    },
    discountPercent: {
      type: Number,
      required: true,
      min: 1,
      max: 100
    },
    promoCode: {
      type: String,
      trim: true,
      uppercase: true,
      default: ''
    },
    bannerImage: {
      type: String,
      trim: true,
      default: ''
    },
    badgeColor: {
      type: String,
      default: '#facc15' // Yellow by default
    },
    validFrom: {
      type: Date,
      required: true
    },
    validUntil: {
      type: Date,
      required: true
    },
    isActive: {
      type: Boolean,
      default: true
    },
    applicableOn: {
      type: String,
      enum: ['all', 'dine-in', 'delivery', 'takeaway'],
      default: 'all'
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    }
  },
  { timestamps: true }
);

const FestivalOffer = mongoose.model('FestivalOffer', festivalOfferSchema);
module.exports = FestivalOffer;
