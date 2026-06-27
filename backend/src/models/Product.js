const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  ingredients: [{ type: String }],
  preparationTime: { type: Number, required: true }, // in minutes
  calories: { type: Number, required: true },
  protein: { type: Number, required: true }, // in grams
  spiceLevel: { type: Number, enum: [0, 1, 2, 3], default: 1 }, // 0 = None, 1 = Mild, 2 = Medium, 3 = Hot
  vegNonVeg: { type: String, enum: ['Veg', 'Eggitarian', 'Non-Veg'], default: 'Eggitarian' },
  rating: { type: Number, default: 4.5 },
  numReviews: { type: Number, default: 0 },
  tags: [{ type: String }],
  isChefRecommended: { type: Boolean, default: false },
  bestPairing: { type: String },
  imagePrompt: { type: String },
  imageUrl: { type: String },
  inStock: { type: Boolean, default: true },
  stock: { type: Number, default: 50 },
  slug: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Product', ProductSchema);
