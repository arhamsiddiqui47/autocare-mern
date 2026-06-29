const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  name:        { type: String, required: true },
  description: { type: String },
  price:       { type: Number, required: true },
  duration:    { type: String },
  category: {
    type: String,
    enum: ['Oil Change', 'Car Wash', 'Diagnostics', 'Tire Service', 'Other']
  },
  isAvailable: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Service', serviceSchema);