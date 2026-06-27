const Reservation = require('../models/Reservation');

// @desc    Create new table reservation
// @route   POST /api/reservations
// @access  Public (Optional auth)
const createReservation = async (req, res) => {
  const { name, email, phone, guests, date, time, notes } = req.body;

  try {
    const reservation = new Reservation({
      user: req.user ? req.user._id : null,
      name,
      email,
      phone,
      guests,
      date,
      time,
      notes
    });

    const createdReservation = await reservation.save();
    res.status(201).json(createdReservation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's reservations
// @route   GET /api/reservations/myreservations
// @access  Private
const getMyReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find({ user: req.user._id }).sort({ date: -1, time: -1 });
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all reservations
// @route   GET /api/reservations
// @access  Private/Admin
const getReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find({}).sort({ date: 1, time: 1 });
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update reservation status
// @route   PUT /api/reservations/:id
// @access  Private/Admin
const updateReservationStatus = async (req, res) => {
  const { status, tableNumber } = req.body;

  try {
    const reservation = await Reservation.findById(req.params.id);

    if (reservation) {
      if (status) reservation.status = status;
      if (tableNumber) reservation.tableNumber = tableNumber;

      const updatedReservation = await reservation.save();
      res.json(updatedReservation);
    } else {
      res.status(404).json({ message: 'Reservation not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createReservation,
  getMyReservations,
  getReservations,
  updateReservationStatus
};
