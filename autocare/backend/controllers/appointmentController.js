const Appointment = require('../models/Appointment');
const Service     = require('../models/Service');

const bookAppointment = async (req, res) => {
  try {
    const { serviceId, appointmentDate, vehicleInfo, notes } = req.body;
    const service = await Service.findById(serviceId);
    if (!service) return res.status(404).json({ message: 'Service not found' });

    const appointment = await Appointment.create({
      customer: req.user._id, service: serviceId,
      appointmentDate, vehicleInfo, notes,
      totalAmount: service.price,
    });
    res.status(201).json(appointment);
  } catch (err) { res.status(400).json({ message: err.message }); }
};

const getMyAppointments = async (req, res) => {
  const data = await Appointment.find({ customer: req.user._id })
    .populate('service', 'name price category').sort({ createdAt: -1 });
  res.json(data);
};

const getAllAppointments = async (req, res) => {
  const data = await Appointment.find()
    .populate('customer', 'name email phone')
    .populate('service', 'name price').sort({ createdAt: -1 });
  res.json(data);
};

const updateAppointmentStatus = async (req, res) => {
  try {
    const appt = await Appointment.findByIdAndUpdate(
      req.params.id, { status: req.body.status }, { new: true }
    );
    res.json(appt);
  } catch (err) { res.status(400).json({ message: err.message }); }
};

const mockPayment = async (req, res) => {
  try {
    const appt = await Appointment.findById(req.params.id);
    if (!appt) return res.status(404).json({ message: 'Not found' });
    if (appt.customer.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Not your appointment' });

    appt.paymentStatus = 'paid';
    await appt.save();
    res.json({ message: 'Payment successful (mock)', appt });
  } catch (err) { res.status(400).json({ message: err.message }); }
};

module.exports = { bookAppointment, getMyAppointments, getAllAppointments, updateAppointmentStatus, mockPayment };