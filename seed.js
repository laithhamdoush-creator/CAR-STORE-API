const dotenv = require('dotenv');
dotenv.config();

const mongoose = require('mongoose');
const User = require('./src/models/User');
const Car = require('./src/models/Car');
const TestDrive = require('./src/models/TestDrive');

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // clean old data
    await TestDrive.deleteMany();
    await Car.deleteMany();
    await User.deleteMany();

    const adminEmail = process.env.ADMIN_EMAIL || 'admin@autovault.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin123';

    // User.create so the password gets hashed
    const admin = await User.create({
      name: 'Showroom Admin',
      email: adminEmail,
      password: adminPassword,
      role: 'admin',
    });

    await User.create({
      name: 'laith',
      email: 'laith@gmail.com',
      password: 'laith123',
      phone: '0999999999',
    });

    const cars = [
      {
        brand: 'Toyota',
        model: 'Supra GR',
        year: 2024,
        price: 58000,
        mileage: 0,
        fuelType: 'Petrol',
        transmission: 'Automatic',
        condition: 'New',
        color: 'Red',
        isFeatured: true,
        images: ['https://example.com/images/supra-1.jpg'],
        description: 'Sport coupe with a turbocharged inline-six engine.',
        specifications: { engine: '3.0L Turbo I6', horsepower: 382, seats: 2 },
      },
      {
        brand: 'BMW',
        model: 'M4',
        year: 2023,
        price: 82000,
        mileage: 5000,
        fuelType: 'Petrol',
        transmission: 'Automatic',
        condition: 'Used',
        color: 'Blue',
        isFeatured: true,
        images: ['https://example.com/images/m4-1.jpg'],
        description: 'High performance coupe in great condition.',
        specifications: { engine: '3.0L Twin-Turbo I6', horsepower: 473, seats: 4 },
      },
      {
        brand: 'Mercedes',
        model: 'C300',
        year: 2022,
        price: 45000,
        mileage: 21000,
        fuelType: 'Petrol',
        transmission: 'Automatic',
        condition: 'Used',
        color: 'Black',
        description: 'Comfortable luxury sedan.',
        specifications: { engine: '2.0L Turbo I4', horsepower: 255, seats: 5 },
      },
      {
        brand: 'Porsche',
        model: 'Taycan',
        year: 2024,
        price: 105000,
        mileage: 0,
        fuelType: 'Electric',
        transmission: 'Automatic',
        condition: 'New',
        color: 'White',
        isFeatured: true,
        description: 'Fully electric sports sedan.',
        specifications: { engine: 'Dual Electric Motor', horsepower: 402, seats: 4 },
      },
      {
        brand: 'Toyota',
        model: 'Camry Hybrid',
        year: 2021,
        price: 27000,
        mileage: 42000,
        fuelType: 'Hybrid',
        transmission: 'Automatic',
        condition: 'Used',
        color: 'Silver',
        description: 'Reliable and fuel efficient family sedan.',
        specifications: { engine: '2.5L Hybrid', horsepower: 208, seats: 5 },
      },
      {
        brand: 'BMW',
        model: '320d',
        year: 2020,
        price: 31000,
        mileage: 60000,
        fuelType: 'Diesel',
        transmission: 'Manual',
        condition: 'Used',
        color: 'Gray',
        isAvailable: false,
        description: 'Sold out, kept in the list for the stats.',
        specifications: { engine: '2.0L Diesel', horsepower: 190, seats: 5 },
      },
    ];

    // add createdBy to every car
    await Car.insertMany(cars.map((car) => ({ ...car, createdBy: admin._id })));

    console.log('Seed done');
    console.log('Admin login: ' + adminEmail + ' / ' + adminPassword);
    console.log('User login: laith@gmail.com / laith123');

    process.exit(0);
  } catch (error) {
    console.log('Seed error: ' + error.message);
    process.exit(1);
  }
};

seed();
