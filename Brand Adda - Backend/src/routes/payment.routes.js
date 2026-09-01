const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/payment.controller');
const { requireAuth } = require('../middleware/auth.middleware');

router.post('/create-order', requireAuth, paymentController.createRazorpayOrder);
router.post('/verify', requireAuth, paymentController.verifyPayment);
router.post('/webhook', paymentController.webhook);

module.exports = router;
