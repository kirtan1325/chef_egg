const express = require('express');
const router = express.Router();
const { getGallery, addPhoto, deletePhoto } = require('../controllers/galleryController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/', getGallery);
router.post('/', protect, admin, addPhoto);
router.delete('/:id', protect, admin, deletePhoto);

module.exports = router;
