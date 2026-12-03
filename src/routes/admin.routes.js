const express = require('express');
const router = express.Router();
const { getStats, getUsers } = require('../controllers/admin.controller');
const { protect, adminOnly } = require('../middlewares/auth.middleware');

// every admin route needs login + admin role
router.use(protect, adminOnly);

router.get('/stats', getStats);
router.get('/users', getUsers);

module.exports = router;
