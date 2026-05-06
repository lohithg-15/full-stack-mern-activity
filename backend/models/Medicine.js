const mongoose = require('mongoose');

// Medicine Schema
const medicineSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  medicineName: {
    type: String,
    required: [true, 'Please provide medicine name'],
    trim: true,
  },
  dosage: {
    type: String,
    required: [true, 'Please provide dosage'],
    trim: true,
  },
  timing: {
    type: String,
    enum: ['Morning', 'Afternoon', 'Night', 'Morning & Night', 'Three Times'],
    required: true,
  },
  frequency: {
    type: String,
    enum: ['Daily', 'Alternate Days', 'Weekly'],
    required: true,
  },
  startDate: {
    type: Date,
    required: true,
  },
  endDate: {
    type: Date,
    default: null,
  },
  notes: {
    type: String,
    default: '',
  },
  status: {
    type: String,
    enum: ['Active', 'Inactive', 'Completed'],
    default: 'Active',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Medicine', medicineSchema);
