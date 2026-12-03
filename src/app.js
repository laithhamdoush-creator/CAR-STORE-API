const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const connectDB = require('./config/db');
const errorHandler = require('./middlewares/errorHandler');

const authRoutes = require('./routes/auth.routes');
const carRoutes = require('./routes/car.routes');
const testDriveRoutes = require('./routes/testDrive.routes');
const adminRoutes = require('./routes/admin.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'AutoVault API is running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/cars', carRoutes);
app.use('/api/test-drives', testDriveRoutes);
app.use('/api/admin', adminRoutes);

// route not found
app.use((req, res, next) => {
  res.status(404);
  next(new Error('Route not found: ' + req.originalUrl));
});

app.use(errorHandler);

const PORT = process.env.PORT || 3000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log('Server running on port ' + PORT);
  });
});

module.exports = app;
