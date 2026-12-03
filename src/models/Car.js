const mongoose = require('mongoose');

const carSchema = new mongoose.Schema(
  {
    brand: {
      type: String,
      required: [true, 'Brand is required'],
      trim: true,
    },
    model: {
      type: String,
      required: [true, 'Model is required'],
      trim: true,
    },
    year: {
      type: Number,
      required: [true, 'Year is required'],
      min: [1900, 'Year is too old'],
      max: [new Date().getFullYear() + 1, 'Year is invalid'],
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    mileage: {
      type: Number,
      default: 0,
      min: [0, 'Mileage cannot be negative'],
    },
    fuelType: {
      type: String,
      enum: ['Petrol', 'Diesel', 'Hybrid', 'Electric'],
      required: [true, 'Fuel type is required'],
    },
    transmission: {
      type: String,
      enum: ['Automatic', 'Manual'],
      required: [true, 'Transmission is required'],
    },
    condition: {
      type: String,
      enum: ['New', 'Used'],
      required: [true, 'Condition is required'],
    },
    color: {
      type: String,
      trim: true,
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    images: [String],
    description: {
      type: String,
      trim: true,
    },
    specifications: {
      engine: String,
      horsepower: Number,
      seats: Number,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  { timestamps: true }
);

carSchema.index({ brand: 1, price: 1 });

module.exports = mongoose.model('Car', carSchema);
