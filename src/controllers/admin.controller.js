const Car = require('../models/Car');
const User = require('../models/User');
const TestDrive = require('../models/TestDrive');
const asyncHandler = require('../utils/asyncHandler');

// GET /api/admin/stats
const getStats = asyncHandler(async (req, res) => {
  const [totalCars, availableCars, soldCars, totalUsers, pendingTestDrives, totalTestDrives] =
    await Promise.all([
      Car.countDocuments(),
      Car.countDocuments({ isAvailable: true }),
      Car.countDocuments({ isAvailable: false }),
      User.countDocuments({ role: 'user' }),
      TestDrive.countDocuments({ status: 'Pending' }),
      TestDrive.countDocuments(),
    ]);

  res.json({
    success: true,
    stats: {
      totalCars,
      availableCars,
      soldCars,
      totalUsers,
      pendingTestDrives,
      totalTestDrives,
    },
  });
});

// GET /api/admin/users
const getUsers = asyncHandler(async (req, res) => {
  const page = Math.max(parseInt(req.query.page) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit) || 10, 1), 50);

  const filter = { role: 'user' };

  const total = await User.countDocuments(filter);
  const users = await User.find(filter)
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);

  res.json({
    success: true,
    total,
    page,
    pages: Math.ceil(total / limit),
    users,
  });
});

module.exports = { getStats, getUsers };
