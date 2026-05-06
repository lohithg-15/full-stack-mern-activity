// Medicine Controller
const Medicine = require('../models/Medicine');

// Helper: Auto-complete medicines whose endDate has passed
const autoCompleteMedicines = async (userId) => {
  const now = new Date();
  now.setHours(23, 59, 59, 999); // End of today

  await Medicine.updateMany(
    {
      userId,
      status: 'Active',
      endDate: { $ne: null, $lt: now },
    },
    { $set: { status: 'Completed' } }
  );
};

// Get all medicines for user
exports.getAllMedicines = async (req, res) => {
  try {
    // Auto-complete expired medicines before returning
    await autoCompleteMedicines(req.userId);

    const medicines = await Medicine.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.status(200).json(medicines);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single medicine
exports.getMedicineById = async (req, res) => {
  try {
    // Auto-complete expired medicines before returning
    await autoCompleteMedicines(req.userId);

    const medicine = await Medicine.findById(req.params.id);
    if (!medicine || medicine.userId.toString() !== req.userId) {
      return res.status(404).json({ message: 'Medicine not found' });
    }
    res.status(200).json(medicine);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create medicine
exports.createMedicine = async (req, res) => {
  try {
    const { medicineName, dosage, timing, frequency, startDate, endDate, notes } = req.body;

    if (!medicineName || !dosage || !timing || !frequency || !startDate) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Determine initial status: if endDate is in the past, mark as Completed
    let status = 'Active';
    if (endDate) {
      const end = new Date(endDate);
      const now = new Date();
      now.setHours(23, 59, 59, 999);
      if (end < now) {
        status = 'Completed';
      }
    }

    const medicine = new Medicine({
      userId: req.userId,
      medicineName,
      dosage,
      timing,
      frequency,
      startDate,
      endDate,
      notes,
      status,
    });

    await medicine.save();
    res.status(201).json({ message: 'Medicine added successfully', medicine });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update medicine
exports.updateMedicine = async (req, res) => {
  try {
    let medicine = await Medicine.findById(req.params.id);
    if (!medicine || medicine.userId.toString() !== req.userId) {
      return res.status(404).json({ message: 'Medicine not found' });
    }

    // If endDate is being updated, check if it should be marked completed
    if (req.body.endDate) {
      const end = new Date(req.body.endDate);
      const now = new Date();
      now.setHours(23, 59, 59, 999);
      if (end < now && (!req.body.status || req.body.status === 'Active')) {
        req.body.status = 'Completed';
      }
    }

    medicine = await Medicine.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json({ message: 'Medicine updated successfully', medicine });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete medicine
exports.deleteMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.findById(req.params.id);
    if (!medicine || medicine.userId.toString() !== req.userId) {
      return res.status(404).json({ message: 'Medicine not found' });
    }

    await Medicine.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Medicine deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Search medicines
exports.searchMedicines = async (req, res) => {
  try {
    const { query } = req.query;
    // Auto-complete before searching
    await autoCompleteMedicines(req.userId);

    const medicines = await Medicine.find({
      userId: req.userId,
      medicineName: { $regex: query, $options: 'i' },
    });
    res.status(200).json(medicines);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Filter medicines
exports.filterMedicines = async (req, res) => {
  try {
    const { status, timing } = req.query;
    // Auto-complete before filtering
    await autoCompleteMedicines(req.userId);

    let filter = { userId: req.userId };

    if (status) filter.status = status;
    if (timing) filter.timing = timing;

    const medicines = await Medicine.find(filter).sort({ createdAt: -1 });
    res.status(200).json(medicines);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
