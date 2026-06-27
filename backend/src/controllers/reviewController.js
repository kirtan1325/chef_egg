const Review = require('../models/Review');
const Product = require('../models/Product');

// @desc    Create product/restaurant review
// @route   POST /api/reviews
// @access  Private
const createReview = async (req, res) => {
  const { rating, foodRating, serviceRating, atmosphereRating, comment, productId, recommendedDish } = req.body;

  try {
    const review = new Review({
      user: req.user._id,
      name: req.user.name,
      product: productId || null,
      rating: Number(rating),
      foodRating: Number(foodRating),
      serviceRating: Number(serviceRating),
      atmosphereRating: Number(atmosphereRating),
      comment,
      isVerified: true,
      visitedDate: new Date().toISOString().split('T')[0],
      recommendedDish: recommendedDish || ''
    });

    const createdReview = await review.save();

    // If review is linked to a product, update that product's rating and reviews count
    if (productId) {
      const product = await Product.findById(productId);
      if (product) {
        const reviews = await Review.find({ product: productId });
        product.numReviews = reviews.length;
        product.rating = parseFloat(
          (reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length).toFixed(1)
        );
        await product.save();
      }
    }

    res.status(201).json(createdReview);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get reviews
// @route   GET /api/reviews
// @access  Public
const getRecentReviews = async (req, res) => {
  try {
    const reviews = await Review.find({}).sort({ createdAt: -1 }).limit(20);
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createReview,
  getRecentReviews
};
