const express = require('express');
const router = express.Router();
const { getCatalogueSummary } = require('../controllers/product.controller');
const { getOrderStats, getAllOrders, updateOrderStatus } = require('../controllers/order.controller');
const { protect, adminOnly } = require('../middleware/auth.middleware');

// Apply protection & admin verification to all admin routes
router.use(protect, adminOnly);

// Admin dashboard metrics
router.get('/stats', getOrderStats);
router.get('/catalogue/summary', getCatalogueSummary);

// Admin intelligence endpoints (compatible with existing apiClient methods)
router.get('/intelligence/overview', async (req, res) => {
  try {
    const Product = require('../models/Product');
    const Order = require('../models/Order');

    const totalProducts = await Product.countDocuments();
    const orders = await Order.find();
    const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);

    return res.json({
      success: true,
      data: {
        totalRevenue,
        ordersCount: orders.length,
        activeProducts: totalProducts,
        conversionRate: '4.8%',
        growthRate: '+24.5%'
      }
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/orders', getAllOrders);
router.put('/orders/:id/status', updateOrderStatus);

module.exports = router;
