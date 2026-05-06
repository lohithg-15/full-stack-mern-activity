// Tracking Controller
const Tracking = require('../models/Tracking');
const Medicine = require('../models/Medicine');

// Create or update tracking record
exports.trackMedicine = async (req, res) => {
  try {
    const { medicineId, date, takenStatus } = req.body;

    if (!medicineId || !date || !takenStatus) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Check if medicine belongs to user
    const medicine = await Medicine.findById(medicineId);
    if (!medicine || medicine.userId.toString() !== req.userId) {
      return res.status(404).json({ message: 'Medicine not found' });
    }

    // Check if tracking record already exists for this date
    let tracking = await Tracking.findOne({
      medicineId,
      userId: req.userId,
      date: new Date(date).toDateString(),
    });

    if (tracking) {
      tracking.takenStatus = takenStatus;
      await tracking.save();
      return res.status(200).json({ message: 'Tracking updated successfully', tracking });
    }

    // Create new tracking record
    tracking = new Tracking({
      medicineId,
      userId: req.userId,
      date: new Date(date),
      takenStatus,
    });

    await tracking.save();
    res.status(201).json({ message: 'Tracking recorded successfully', tracking });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get tracking history
exports.getTrackingHistory = async (req, res) => {
  try {
    const { medicineId, startDate, endDate } = req.query;

    let filter = { userId: req.userId };

    if (medicineId) filter.medicineId = medicineId;

    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) filter.date.$lte = new Date(endDate);
    }

    const history = await Tracking.find(filter)
      .populate('medicineId', 'medicineName dosage')
      .sort({ date: -1 });

    res.status(200).json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get today's tracking
exports.getTodayTracking = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const tracking = await Tracking.find({
      userId: req.userId,
      date: { $gte: today, $lt: tomorrow },
    }).populate('medicineId', 'medicineName dosage timing');

    res.status(200).json(tracking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
