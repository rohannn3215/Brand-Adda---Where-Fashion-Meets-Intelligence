const Order = require('../models/Order');
const Product = require('../models/Product');
const Cart = require('../models/Cart');
const Coupon = require('../models/Coupon');

class OrderService {
  async createOrder(userId, orderData) {
    const { shippingAddress, coupon: couponCode, paymentMethod = 'razorpay' } = orderData;

    // Fetch user cart
    const cart = await Cart.findOne({ user: userId }).populate('items.product');

    if (!cart || cart.items.length === 0) {
      const error = new Error('Cart is empty');
      error.statusCode = 400;
      error.errorCode = 'EMPTY_CART';
      throw error;
    }

    const orderItems = [];
    let subtotal = 0;

    // Validate inventory and calculate prices server-side
    for (const item of cart.items) {
      const product = await Product.findById(item.product._id || item.product);

      if (!product || !product.isActive) {
        const error = new Error(`Product ${item.product.name || 'item'} is no longer available`);
        error.statusCode = 400;
        error.errorCode = 'PRODUCT_UNAVAILABLE';
        throw error;
      }

      // Check overall stock
      if (product.stock < item.quantity) {
        const error = new Error(`Insufficient stock for product: ${product.name}`);
        error.statusCode = 400;
        error.errorCode = 'INSUFFICIENT_STOCK';
        throw error;
      }

      // If variants exist, check variant stock
      if (product.variants && product.variants.length > 0) {
        const variant = product.variants.find(
          v => v.color.toLowerCase() === item.color.toLowerCase() && v.size.toLowerCase() === item.size.toLowerCase()
        );
        if (variant && variant.stock < item.quantity) {
          const error = new Error(`Insufficient stock for ${product.name} (${item.color}, ${item.size})`);
          error.statusCode = 400;
          error.errorCode = 'INSUFFICIENT_VARIANT_STOCK';
          throw error;
        }
      }

      const itemTotal = product.price * item.quantity;
      subtotal += itemTotal;

      orderItems.push({
        product: product._id,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
        size: item.size,
        color: item.color,
        image: product.images[0] || ''
      });
    }

    // Coupon validation server-side
    let discount = 0;
    if (couponCode) {
      const couponDoc = await Coupon.findOne({
        code: couponCode.toUpperCase(),
        isActive: true,
        expiryDate: { $gte: new Date() }
      });

      if (couponDoc && subtotal >= couponDoc.minimumOrderAmount) {
        if (couponDoc.type === 'percentage') {
          discount = (subtotal * couponDoc.value) / 100;
          if (couponDoc.maximumDiscount && discount > couponDoc.maximumDiscount) {
            discount = couponDoc.maximumDiscount;
          }
        } else if (couponDoc.type === 'fixed') {
          discount = couponDoc.value;
        }
        discount = Math.min(discount, subtotal);

        // Update coupon usage count
        couponDoc.usedCount += 1;
        await couponDoc.save();
      }
    }

    const shippingFee = subtotal > 1999 ? 0 : 99;
    const totalAmount = Math.max(0, subtotal - discount + shippingFee);

    // Create Order document
    const order = await Order.create({
      user: userId,
      items: orderItems,
      shippingAddress,
      subtotal,
      discount,
      shippingFee,
      totalAmount,
      coupon: couponCode || '',
      paymentMethod,
      paymentStatus: 'pending',
      orderStatus: 'pending'
    });

    // Safely decrement stock
    for (const item of orderItems) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity }
      });
    }

    // Clear cart
    cart.items = [];
    await cart.save();

    return order;
  }

  async getUserOrders(userId) {
    return await Order.find({ user: userId }).sort({ createdAt: -1 });
  }

  async getOrderById(orderId, userId, isAdmin = false) {
    const order = await Order.findById(orderId).populate('user', 'name email phone');

    if (!order) {
      const error = new Error('Order not found');
      error.statusCode = 404;
      error.errorCode = 'ORDER_NOT_FOUND';
      throw error;
    }

    if (!isAdmin && order.user._id.toString() !== userId.toString()) {
      const error = new Error('Not authorized to access this order');
      error.statusCode = 403;
      error.errorCode = 'FORBIDDEN';
      throw error;
    }

    return order;
  }

  async cancelOrder(orderId, userId) {
    const order = await Order.findById(orderId);

    if (!order) {
      const error = new Error('Order not found');
      error.statusCode = 404;
      error.errorCode = 'ORDER_NOT_FOUND';
      throw error;
    }

    if (order.user.toString() !== userId.toString()) {
      const error = new Error('Not authorized to cancel this order');
      error.statusCode = 403;
      error.errorCode = 'FORBIDDEN';
      throw error;
    }

    if (!['pending', 'confirmed'].includes(order.orderStatus)) {
      const error = new Error(`Order cannot be cancelled in status: ${order.orderStatus}`);
      error.statusCode = 400;
      error.errorCode = 'CANNOT_CANCEL';
      throw error;
    }

    order.orderStatus = 'cancelled';
    order.cancelledAt = new Date();
    await order.save();

    // Restore stock
    for (const item of order.items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: item.quantity }
      });
    }

    return order;
  }
}

module.exports = new OrderService();
