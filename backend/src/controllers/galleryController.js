const Gallery = require('../models/Gallery');

// @desc    Get all gallery photos (public)
// @route   GET /api/gallery
// @access  Public
const getGallery = async (req, res) => {
  try {
    const { category } = req.query;
    const filter = category && category !== 'all' ? { category } : {};
    const photos = await Gallery.find(filter)
      .sort({ createdAt: -1 })
      .populate('addedBy', 'name');
    res.json(photos);
  } catch (error) {
    console.error('Get gallery error:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add a photo to gallery (admin only)
// @route   POST /api/gallery
// @access  Private/Admin
const addPhoto = async (req, res) => {
  try {
    const { imageUrl, title, caption, category } = req.body;

    if (!imageUrl || !title) {
      return res.status(400).json({ message: 'Image URL and title are required' });
    }

    const photo = await Gallery.create({
      imageUrl,
      title,
      caption: caption || '',
      category: category || 'food',
      addedBy: req.user._id
    });

    res.status(201).json(photo);
  } catch (error) {
    console.error('Add photo error:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a gallery photo (admin only)
// @route   DELETE /api/gallery/:id
// @access  Private/Admin
const deletePhoto = async (req, res) => {
  try {
    const photo = await Gallery.findById(req.params.id);
    if (!photo) {
      return res.status(404).json({ message: 'Photo not found' });
    }
    await photo.deleteOne();
    res.json({ message: 'Photo deleted successfully' });
  } catch (error) {
    console.error('Delete photo error:', error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getGallery, addPhoto, deletePhoto };
