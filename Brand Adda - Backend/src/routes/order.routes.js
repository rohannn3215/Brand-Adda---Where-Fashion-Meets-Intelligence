const express = require('express');
const router = express.Router();
const {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus
} = require('../controllers/order.controller');
const { protect, adminOnly, optionalAuth } = require('../middleware/auth.middleware');

// Public / Authenticated Order placement
router.post('/', optionalAuth, createOrder);

// User's own orders
router.get('/my-orders', protect, getMyOrders);

// Admin Order Management
router.get('/', protect, adminOnly, getAllOrders);
router.put('/:id/status', protect, adminOnly, updateOrderStatus);

module.exports = router;
