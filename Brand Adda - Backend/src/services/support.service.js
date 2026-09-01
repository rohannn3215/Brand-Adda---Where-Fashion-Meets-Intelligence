const Order = require('../models/Order');
const Product = require('../models/Product');
const Wishlist = require('../models/Wishlist');
const Cart = require('../models/Cart');
const GeminiProvider = require('./ai/GeminiProvider');
const supportPrompt = require('./ai/prompts/support.prompt');

class SupportService {
  constructor() {
    this.aiProvider = new GeminiProvider();
  }

  // Safe Predefined Backend Tools with Ownership Validation
  async getMyOrders(userId) {
    if (!userId) return { success: false, message: 'Please log in to view your orders.' };
    const orders = await Order.find({ user: userId }).sort({ createdAt: -1 }).limit(5).lean();
    return {
      success: true,
      orders: orders.map(o => ({
        orderId: o._id,
        status: o.orderStatus,
        paymentStatus: o.paymentStatus,
        totalAmount: o.totalAmount,
        createdAt: o.createdAt,
        itemCount: o.items ? o.items.length : 0
      }))
    };
  }

  async getOrderDetails(userId, orderId) {
    if (!userId) return { success: false, message: 'Authorization required.' };
    const order = await Order.findOne({ _id: orderId, user: userId }).lean();
    if (!order) {
      return { success: false, message: 'Order not found or access denied.' };
    }
    return { success: true, order };
  }

  async searchProducts(query) {
    const products = await Product.find({
      $or: [
        { name: { $regex: query, $options: 'i' } },
        { category: { $regex: query, $options: 'i' } },
        { tags: { $in: [new RegExp(query, 'i')] } }
      ]
    }).limit(4).select('name price images category stock rating').lean();
    return { success: true, count: products.length, products };
  }

  getReturnPolicy() {
    return {
      success: true,
      policy: "Brand Adda provides a 14-day hassle-free return and exchange policy. Items must be unworn with original tags attached."
    };
  }

  getShippingPolicy() {
    return {
      success: true,
      policy: "Free standard shipping on all orders over ₹999 across India. Standard delivery window is 2-4 business days."
    };
  }

  async handleSupportQuery(userId, query) {
    const qLower = query.toLowerCase();

    // Intent routing for tool invocation
    if (qLower.includes('order') || qLower.includes('where is my package') || qLower.includes('status')) {
      const ordersRes = await this.getMyOrders(userId);
      if (ordersRes.orders && ordersRes.orders.length > 0) {
        const latest = ordersRes.orders[0];
        return {
          answer: `Here is your most recent order details:\n- Order ID: #${String(latest.orderId).slice(-6)}\n- Status: ${latest.status.toUpperCase()}\n- Total Amount: ₹${latest.totalAmount}\n- Payment: ${latest.paymentStatus}`,
          cardType: 'order',
          data: latest
        };
      } else {
        return {
          answer: "I couldn't find any recent orders associated with your account. If you just placed an order, please allow a few minutes for status updates.",
          cardType: 'info'
        };
      }
    }

    if (qLower.includes('return') || qLower.includes('exchange') || qLower.includes('refund')) {
      const policy = this.getReturnPolicy();
      return {
        answer: policy.policy + "\n\nWould you like me to initiate a return request for one of your recent orders?",
        cardType: 'action',
        action: 'confirm_return'
      };
    }

    if (qLower.includes('shipping') || qLower.includes('delivery')) {
      const shipPolicy = this.getShippingPolicy();
      return {
        answer: shipPolicy.policy,
        cardType: 'info'
      };
    }

    // Default conversational AI response
    const catalogSample = await Product.find({ isActive: true }).limit(3).select('name price category').lean();
    const fallbackAnswer = "Hi! I'm Brand Adda Support AI. You can ask me about your order status, shipping times, returns, sizing guidance, or browse our catalog!";

    if (!this.aiProvider.model) {
      return { answer: fallbackAnswer, cardType: 'text' };
    }

    const prompt = supportPrompt.buildSupportPrompt(query, { userId }, catalogSample);
    const text = await this.aiProvider.generateText(prompt, { fallbackText: fallbackAnswer });
    return { answer: text, cardType: 'text' };
  }
}

module.exports = new SupportService();
