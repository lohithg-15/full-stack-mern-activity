const mongoose = require('mongoose');

// Tracking Schema - To track if medicine was taken
const trackingSchema = new mongoose.Schema({
  medicineId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Medicine',
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  takenStatus: {
    type: String,
    enum: ['Taken', 'Missed', 'Skipped'],
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Tracking', trackingSchema);
