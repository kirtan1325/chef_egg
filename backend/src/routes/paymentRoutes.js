const express = require('express');
const router = express.Router();
const { createCheckoutSession, verifySession, verifyUpiPayment } = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');

router.post('/create-checkout-session', protect, createCheckoutSession);
router.post('/verify-session', protect, verifySession);
router.post('/verify-upi', protect, verifyUpiPayment);

module.exports = router;
