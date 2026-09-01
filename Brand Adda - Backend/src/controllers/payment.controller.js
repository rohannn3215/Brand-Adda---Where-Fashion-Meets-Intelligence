const paymentService = require('../services/payment.service');
const emailService = require('../services/email.service');
const Order = require('../models/Order');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const createRazorpayOrder = async (req, res, next) => {
  try {
    const { orderId } = req.body;
    const order = await Order.findById(orderId);

    if (!order) {
      return errorResponse(res, 'Order not found', 404, 'ORDER_NOT_FOUND');
    }

    if (order.user.toString() !== req.user._id.toString()) {
      return errorResponse(res, 'Not authorized to pay for this order', 403, 'FORBIDDEN');
    }

    const razorpayOrder = await paymentService.createRazorpayOrder(order.totalAmount, order._id.toString());
    order.razorpayOrderId = razorpayOrder.id;
    await order.save();

    return successResponse(res, {
      razorpayOrderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      keyId: process.env.RAZORPAY_KEY_ID || 'rzp_test_brandadda_key'
    }, 'Razorpay order created');
  } catch (error) {
    next(error);
  }
};

const verifyPayment = async (req, res, next) => {
  try {
    const { orderId, razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body;

    const isValid = paymentService.verifyPaymentSignature(razorpayOrderId, razorpayPaymentId, razorpaySignature);

    if (!isValid) {
      const order = await Order.findById(orderId);
      if (order) {
        order.paymentStatus = 'failed';
        await order.save();
      }
      return errorResponse(res, 'Invalid payment signature. Payment verification failed.', 400, 'PAYMENT_VERIFICATION_FAILED');
    }

    const order = await Order.findById(orderId);
    if (!order) {
      return errorResponse(res, 'Order not found', 404, 'ORDER_NOT_FOUND');
    }

    order.paymentStatus = 'paid';
    order.paymentId = razorpayPaymentId;
    order.orderStatus = 'confirmed';
    await order.save();

    // Send confirmation email asynchronously
    emailService.sendOrderConfirmation(req.user.email, order);

    return successResponse(res, order, 'Payment verified and order confirmed');
  } catch (error) {
    next(error);
  }
};

const webhook = async (req, res) => {
  // Handle Razorpay webhooks asynchronously
  return res.status(200).json({ status: 'ok' });
};

module.exports = {
  createRazorpayOrder,
  verifyPayment,
  webhook
};
