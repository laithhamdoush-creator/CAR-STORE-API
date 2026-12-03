const Car = require('../models/Car');
const TestDrive = require('../models/TestDrive');
const asyncHandler = require('../utils/asyncHandler');
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// GET /api/cars
const getCars = asyncHandler(async (req, res) => {
  const { brand, condition, transmission, fuelType, minPrice, maxPrice, search, sort } = req.query;

  const page = Math.max(parseInt(req.query.page) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit) || 10, 1), 50);

  const filter = {};

  if (brand) filter.brand = new RegExp('^' + escapeRegex(brand) + '$', 'i');
  if (condition) filter.condition = condition;
  if (transmission) filter.transmission = transmission;
  if (fuelType) filter.fuelType = fuelType;

  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }

  if (search) {
    const regex = new RegExp(escapeRegex(search), 'i');
    filter.$or = [{ brand: regex }, { model: regex }];
  }

  // sorting: price_asc, price_desc or newest (default)
  let sortBy = { createdAt: -1 };
  if (sort === 'price_asc') sortBy = { price: 1 };
  if (sort === 'price_desc') sortBy = { price: -1 };

  const total = await Car.countDocuments(filter);
  const cars = await Car.find(filter)
    .sort(sortBy)
    .skip((page - 1) * limit)
    .limit(limit);

  res.json({
    success: true,
    total,
    page,
    pages: Math.ceil(total / limit),
    count: cars.length,
    cars,
  });
});

// GET /api/cars/featured
const getFeaturedCars = asyncHandler(async (req, res) => {
  const cars = await Car.find({ isFeatured: true, isAvailable: true })
    .sort({ createdAt: -1 })
    .limit(8);

  res.json({ success: true, count: cars.length, cars });
});

// GET /api/cars/:id
const getCarById = asyncHandler(async (req, res) => {
  const car = await Car.findById(req.params.id);

  if (!car) {
    res.status(404);
    throw new Error('Car not found');
  }

  res.json({ success: true, car });
});

// POST /api/cars (admin)
const createCar = asyncHandler(async (req, res) => {
  const car = await Car.create({ ...req.body, createdBy: req.user._id });

  res.status(201).json({ success: true, car });
});

// PUT /api/cars/:id (admin)
const updateCar = asyncHandler(async (req, res) => {
  delete req.body.createdBy;

  const car = await Car.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!car) {
    res.status(404);
    throw new Error('Car not found');
  }

  res.json({ success: true, car });
});

// DELETE /api/cars/:id (admin)
const deleteCar = asyncHandler(async (req, res) => {
  const car = await Car.findByIdAndDelete(req.params.id);

  if (!car) {
    res.status(404);
    throw new Error('Car not found');
  }

  // remove the test drive requests of this car too
  await TestDrive.deleteMany({ carId: car._id });

  res.json({ success: true, message: 'Car deleted successfully' });
});

// PATCH /api/cars/:id/availability (admin)
const updateAvailability = asyncHandler(async (req, res) => {
  const { isAvailable } = req.body;

  if (typeof isAvailable !== 'boolean') {
    res.status(400);
    throw new Error('isAvailable must be true or false');
  }

  const car = await Car.findByIdAndUpdate(
    req.params.id,
    { isAvailable },
    { new: true }
  );

  if (!car) {
    res.status(404);
    throw new Error('Car not found');
  }

  res.json({ success: true, car });
});

module.exports = {
  getCars,
  getFeaturedCars,
  getCarById,
  createCar,
  updateCar,
  deleteCar,
  updateAvailability,
};
