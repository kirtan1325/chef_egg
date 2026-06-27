const FestivalOffer = require('../models/FestivalOffer');

// @desc    Get all festival offers (public)
// @route   GET /api/festival-offers
// @access  Public
const getFestivalOffers = async (req, res) => {
  try {
    const now = new Date();
    // Return all offers; frontend filters active vs expired for display
    const offers = await FestivalOffer.find()
      .sort({ createdAt: -1 })
      .populate('createdBy', 'name');
    res.json(offers);
  } catch (error) {
    console.error('Get festival offers error:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get only currently active festival offers (public)
// @route   GET /api/festival-offers/active
// @access  Public
const getActiveOffers = async (req, res) => {
  try {
    const now = new Date();
    const offers = await FestivalOffer.find({
      isActive: true,
      validFrom: { $lte: now },
      validUntil: { $gte: now }
    }).sort({ createdAt: -1 });
    res.json(offers);
  } catch (error) {
    console.error('Get active offers error:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a festival offer (admin only)
// @route   POST /api/festival-offers
// @access  Private/Admin
const createOffer = async (req, res) => {
  try {
    const {
      title,
      description,
      discountPercent,
      promoCode,
      bannerImage,
      badgeColor,
      validFrom,
      validUntil,
      isActive,
      applicableOn
    } = req.body;

    if (!title || !description || !discountPercent || !validFrom || !validUntil) {
      return res.status(400).json({
        message: 'Title, description, discount percent, and dates are required'
      });
    }

    const offer = await FestivalOffer.create({
      title,
      description,
      discountPercent,
      promoCode: promoCode || '',
      bannerImage: bannerImage || '',
      badgeColor: badgeColor || '#facc15',
      validFrom,
      validUntil,
      isActive: isActive !== undefined ? isActive : true,
      applicableOn: applicableOn || 'all',
      createdBy: req.user._id
    });

    res.status(201).json(offer);
  } catch (error) {
    console.error('Create offer error:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a festival offer (admin only)
// @route   PUT /api/festival-offers/:id
// @access  Private/Admin
const updateOffer = async (req, res) => {
  try {
    const offer = await FestivalOffer.findById(req.params.id);
    if (!offer) {
      return res.status(404).json({ message: 'Festival offer not found' });
    }

    const fields = [
      'title', 'description', 'discountPercent', 'promoCode',
      'bannerImage', 'badgeColor', 'validFrom', 'validUntil',
      'isActive', 'applicableOn'
    ];

    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        offer[field] = req.body[field];
      }
    });

    const updated = await offer.save();
    res.json(updated);
  } catch (error) {
    console.error('Update offer error:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a festival offer (admin only)
// @route   DELETE /api/festival-offers/:id
// @access  Private/Admin
const deleteOffer = async (req, res) => {
  try {
    const offer = await FestivalOffer.findById(req.params.id);
    if (!offer) {
      return res.status(404).json({ message: 'Festival offer not found' });
    }
    await offer.deleteOne();
    res.json({ message: 'Festival offer deleted successfully' });
  } catch (error) {
    console.error('Delete offer error:', error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getFestivalOffers,
  getActiveOffers,
  createOffer,
  updateOffer,
  deleteOffer
};
