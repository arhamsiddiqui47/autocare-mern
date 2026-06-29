const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  service:  { type: mongoose.Schema.Types.ObjectId, ref: 'Service', required: true },
  appointmentDate: { type: Date, required: true },
  vehicleInfo: {
    make:         String,
    model:        String,
    year:         Number,
    licensePlate: String,
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'in-progress', 'completed', 'cancelled'],
    default: 'pending'
  },
  paymentStatus: { type: String, enum: ['unpaid', 'paid'], default: 'unpaid' },
  totalAmount:   { type: Number },
  notes:         { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Appointment', appointmentSchema);