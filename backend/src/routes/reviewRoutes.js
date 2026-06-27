const express = require('express');
const router = express.Router();
const {
  createReview,
  getRecentReviews
} = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, createReview);
router.get('/', getRecentReviews);

module.exports = router;
