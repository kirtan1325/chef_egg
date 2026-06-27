const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema(
  {
    imageUrl: {
      type: String,
      required: [true, 'Image URL is required'],
      trim: true
    },
    title: {
      type: String,
      required: [true, 'Photo title is required'],
      trim: true,
      maxlength: 100
    },
    caption: {
      type: String,
      trim: true,
      maxlength: 300,
      default: ''
    },
    category: {
      type: String,
      enum: ['food', 'ambiance', 'events', 'team'],
      default: 'food'
    },
    addedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    }
  },
  { timestamps: true }
);

const Gallery = mongoose.model('Gallery', gallerySchema);
module.exports = Gallery;
