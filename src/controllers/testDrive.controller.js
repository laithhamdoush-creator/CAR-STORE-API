const TestDrive = require('../models/TestDrive');
const Car = require('../models/Car');
const asyncHandler = require('../utils/asyncHandler');

const allowedStatuses = ['Approved', 'Completed', 'Cancelled'];

// POST /api/test-drives
const createTestDrive = asyncHandler(async (req, res) => {
  const { carId, requestedDate, notes } = req.body;

  if (!carId || !requestedDate) {
    res.status(400);
    throw new Error('Please provide carId and requestedDate');
  }

  const date = new Date(requestedDate);
  if (isNaN(date.getTime())) {
    res.status(400);
    throw new Error('requestedDate is not a valid date');
  }
  if (date <= new Date()) {
    res.status(400);
    throw new Error('requestedDate must be in the future');
  }

  const car = await Car.findById(carId);
  if (!car) {
    res.status(404);
    throw new Error('Car not found');
  }
  if (!car.isAvailable) {
    res.status(400);
    throw new Error('This car is not available');
  }

  // one open request per user per car
  const existing = await TestDrive.findOne({
    userId: req.user._id,
    carId,
    status: { $in: ['Pending', 'Approved'] },
  });
  if (existing) {
    res.status(400);
    throw new Error('You already have an open test drive request for this car');
  }

  const testDrive = await TestDrive.create({
    userId: req.user._id,
    carId,
    requestedDate: date,
    notes,
  });

  res.status(201).json({ success: true, testDrive });
});

// GET /api/test-drives/my
const getMyTestDrives = asyncHandler(async (req, res) => {
  const testDrives = await TestDrive.find({ userId: req.user._id })
    .populate('carId', 'brand model year price images')
    .sort({ createdAt: -1 });

  res.json({ success: true, count: testDrives.length, testDrives });
});

// GET /api/test-drives (admin)
const getAllTestDrives = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.status) filter.status = req.query.status;

  const testDrives = await TestDrive.find(filter)
    .populate('userId', 'name email phone')
    .populate('carId', 'brand model year price')
    .sort({ createdAt: -1 });

  res.json({ success: true, count: testDrives.length, testDrives });
});

// PATCH /api/test-drives/:id/status (admin)
const updateTestDriveStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;

  if (!allowedStatuses.includes(status)) {
    res.status(400);
    throw new Error('Status must be one of: ' + allowedStatuses.join(', '));
  }

  const testDrive = await TestDrive.findById(req.params.id);
  if (!testDrive) {
    res.status(404);
    throw new Error('Test drive request not found');
  }

  if (testDrive.status === 'Completed' || testDrive.status === 'Cancelled') {
    res.status(400);
    throw new Error('This request is already ' + testDrive.status);
  }

  if (status === 'Completed' && testDrive.status !== 'Approved') {
    res.status(400);
    throw new Error('Only approved requests can be completed');
  }

  testDrive.status = status;
  await testDrive.save();

  res.json({ success: true, testDrive });
});

module.exports = {
  createTestDrive,
  getMyTestDrives,
  getAllTestDrives,
  updateTestDriveStatus,
};
