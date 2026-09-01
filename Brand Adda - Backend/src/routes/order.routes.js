const express = require('express');
const router = express.Router();
const orderController = require('../controllers/order.controller');
const { requireAuth } = require('../middleware/auth.middleware');
const { requireAdmin } = require('../middleware/admin.middleware');
const { validateRequest } = require('../middleware/validation.middleware');
const { orderSchema } = require('../validators/order.validator');

router.use(requireAuth);
router.post('/', validateRequest(orderSchema), orderController.createOrder);
router.get('/', orderController.getOrders);
router.get('/:id', orderController.getOrderById);
router.patch('/:id/cancel', orderController.cancelOrder);

// Admin status update
router.patch('/admin/:id/status', requireAdmin, orderController.updateOrderStatus);

module.exports = router;
