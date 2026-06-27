const express = require('express');
const router = express.Router();
const {
  getFestivalOffers,
  getActiveOffers,
  createOffer,
  updateOffer,
  deleteOffer
} = require('../controllers/festivalOfferController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/', getFestivalOffers);
router.get('/active', getActiveOffers);
router.post('/', protect, admin, createOffer);
router.put('/:id', protect, admin, updateOffer);
router.delete('/:id', protect, admin, deleteOffer);

module.exports = router;
