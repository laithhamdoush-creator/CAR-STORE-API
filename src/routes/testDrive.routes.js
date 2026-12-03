const express = require('express');
const router = express.Router();
const {
  createTestDrive,
  getMyTestDrives,
  getAllTestDrives,
  updateTestDriveStatus,
} = require('../controllers/testDrive.controller');
const { protect, adminOnly } = require('../middlewares/auth.middleware');

router.post('/', protect, createTestDrive);
router.get('/my', protect, getMyTestDrives); // must be before other routes with params
router.get('/', protect, adminOnly, getAllTestDrives);
router.patch('/:id/status', protect, adminOnly, updateTestDriveStatus);

module.exports = router;
