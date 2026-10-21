const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const env = require('./config/env');
const { notFound, errorHandler } = require('./middleware/error.middleware');

// Routes
const authRoutes = require('./routes/auth.routes');
const productRoutes = require('./routes/product.routes');
const orderRoutes = require('./routes/order.routes');
const cartRoutes = require('./routes/cart.routes');
const adminRoutes = require('./routes/admin.routes');

const app = express();

// Security HTTP headers
app.use(helmet());

// CORS configuration (allow dynamic origin reflection for full credentials compatibility)
app.use(cors({
  origin: true,
  credentials: true
}));

// Request logging
if (env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health Check API
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'Brand Adda API operational',
    timestamp: new Date()
  });
});

// Base Route
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Brand Adda Backend Server is running',
    status: 'online'
  });
});

// Mount Master API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/admin', adminRoutes);

// Payments Mock / Razorpay Endpoint
app.post('/api/payments/create-order', (req, res) => {
  const { orderId, amount = 1000 } = req.body;
  res.status(200).json({
    success: true,
    data: {
      id: `rzp_order_${Date.now()}`,
      currency: 'INR',
      amount: amount * 100,
      orderId
    }
  });
});

app.post('/api/payments/verify', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Payment verified successfully! 💳'
  });
});

// Error Middlewares
app.use(notFound);
app.use(errorHandler);

module.exports = app;
