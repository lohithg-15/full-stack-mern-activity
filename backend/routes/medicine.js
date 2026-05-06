// Medicine Routes
const express = require('express');
const router = express.Router();
const {
  getAllMedicines,
  getMedicineById,
  createMedicine,
  updateMedicine,
  deleteMedicine,
  searchMedicines,
  filterMedicines,
} = require('../controllers/medicineController');
const authMiddleware = require('../middleware/auth');

// All routes require authentication
router.use(authMiddleware);

// CRUD Routes
router.get('/', getAllMedicines);
router.get('/search', searchMedicines);
router.get('/filter', filterMedicines);
router.get('/:id', getMedicineById);
router.post('/', createMedicine);
router.put('/:id', updateMedicine);
router.delete('/:id', deleteMedicine);

module.exports = router;
