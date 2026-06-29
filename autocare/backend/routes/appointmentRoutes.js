const express = require('express');
const router  = express.Router();
const { bookAppointment, getMyAppointments, getAllAppointments, updateAppointmentStatus, mockPayment } = require('../controllers/appointmentController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.post('/',             protect, bookAppointment);
router.get('/my',            protect, getMyAppointments);
router.get('/all',           protect, adminOnly, getAllAppointments);
router.put('/:id/status',    protect, adminOnly, updateAppointmentStatus);
router.put('/:id/pay',       protect, mockPayment);

module.exports = router;