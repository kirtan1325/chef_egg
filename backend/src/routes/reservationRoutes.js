const express = require('express');
const router = express.Router();
const {
  createReservation,
  getMyReservations,
  getReservations,
  updateReservationStatus
} = require('../controllers/reservationController');
const { protect, admin } = require('../middleware/authMiddleware');

// Public booking, optionally verified if token is supplied
router.post('/', (req, res, next) => {
  if (req.headers.authorization) {
    return protect(req, res, next);
  }
  next();
}, createReservation);

router.get('/myreservations', protect, getMyReservations);

router.get('/', protect, admin, getReservations);
router.put('/:id', protect, admin, updateReservationStatus);

module.exports = router;
