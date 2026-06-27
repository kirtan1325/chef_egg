const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: { type: String, required: true },
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' }, // If reviewing a specific dish
  rating: { type: Number, required: true, min: 1, max: 5 },
  foodRating: { type: Number, min: 1, max: 5, default: 5 },
  serviceRating: { type: Number, min: 1, max: 5, default: 5 },
  atmosphereRating: { type: Number, min: 1, max: 5, default: 5 },
  comment: { type: String, required: true },
  isVerified: { type: Boolean, default: true },
  visitedDate: { type: String }, // Format YYYY-MM-DD
  recommendedDish: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Review', ReviewSchema);
