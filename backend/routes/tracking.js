// Tracking Routes
const express = require('express');
const router = express.Router();
const {
  trackMedicine,
  getTrackingHistory,
  getTodayTracking,
} = require('../controllers/trackingController');
const authMiddleware = require('../middleware/auth');

// All routes require authentication
router.use(authMiddleware);

router.post('/', trackMedicine);
router.get('/history', getTrackingHistory);
router.get('/today', getTodayTracking);

module.exports = router;
