const Order = require('../models/Order');
const { successResponse, errorResponse } = require('../utils/apiResponse');

/**
 * @desc    Create a new customer order
 * @route   POST /api/orders
 * @access  Public / Optional Auth
 */
const createOrder = async (req, res) => {
  try {
    const {
      customerName,
      customerEmail,
      customerPhone,
      shippingAddress,
      items,
      paymentMethod = 'cod',
      paymentStatus = 'completed',
      discount = 0
    } = req.body;

    if (!items || !items.length) {
      return errorResponse(res, 'No items provided in order', 400, 'EMPTY_CART');
    }

    if (!customerName || !customerEmail || !customerPhone || !shippingAddress) {
      return errorResponse(res, 'Customer name, email, phone, and complete shipping address are required', 400, 'SHIPPING_DETAILS_MISSING');
    }

    // Calculate subtotal
    const subtotal = items.reduce((sum, item) => sum + (Number(item.price) * Number(item.quantity)), 0);
    const shippingFee = subtotal > 999 ? 0 : 99;
    const totalAmount = Math.max(0, subtotal + shippingFee - Number(discount));

    // Generate unique human-readable order number
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const datePrefix = new Date().getFullYear();
    const orderNumber = `BA-${datePrefix}-${randomSuffix}`;

    const order = await Order.create({
      orderNumber,
      user: req.user ? req.user._id : null,
      customerName: customerName.trim(),
      customerEmail: customerEmail.toLowerCase().trim(),
      customerPhone: customerPhone.trim(),
      shippingAddress: {
        street: shippingAddress.street || 'Near College Road',
        city: shippingAddress.city || 'Nashik',
        state: shippingAddress.state || 'Maharashtra',
        pincode: shippingAddress.pincode || '422005'
      },
      items: items.map(item => ({
        productId: item.productId || item.id || 'item-unknown',
        name: item.name,
        price: Number(item.price),
        quantity: Number(item.quantity) || 1,
        size: item.size || 'L',
        color: item.color || 'Standard',
        image: item.image || ''
      })),
      subtotal,
      shippingFee,
      discount: Number(discount),
      totalAmount,
      paymentMethod,
      paymentStatus: paymentMethod === 'cod' ? 'pending' : (paymentStatus || 'completed'),
      orderStatus: 'Placed',
      timeline: [
        {
          status: 'Placed',
          timestamp: new Date(),
          note: `Order ${orderNumber} placed via ${paymentMethod.toUpperCase()}`
        }
      ]
    });

    return successResponse(res, order, 'Order placed successfully! 🛍️', 201);
  } catch (error) {
    return errorResponse(res, error.message, 500, 'CREATE_ORDER_FAILED');
  }
};

/**
 * @desc    Get orders for current user
 * @route   GET /api/orders/my-orders
 * @access  Private
 */
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      $or: [
        { user: req.user._id },
        { customerEmail: req.user.email }
      ]
    }).sort({ createdAt: -1 });

    return successResponse(res, orders, `Retrieved ${orders.length} orders`);
  } catch (error) {
    return errorResponse(res, error.message, 500, 'FETCH_USER_ORDERS_FAILED');
  }
};

/**
 * @desc    Get all orders (Admin)
 * @route   GET /api/orders
 * @access  Private/Admin
 */
const getAllOrders = async (req, res) => {
  try {
    const { status, limit = 100 } = req.query;
    const filter = {};

    if (status && status !== 'All') {
      filter.orderStatus = status;
    }

    const orders = await Order.find(filter)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit));

    return successResponse(res, orders, `Retrieved ${orders.length} orders`);
  } catch (error) {
    return errorResponse(res, error.message, 500, 'FETCH_ALL_ORDERS_FAILED');
  }
};

/**
 * @desc    Update order status (Admin)
 * @route   PUT /api/orders/:id/status
 * @access  Private/Admin
 */
const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { orderStatus, note } = req.body;

    const validStatuses = ['Placed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
    if (!validStatuses.includes(orderStatus)) {
      return errorResponse(res, `Invalid status. Choose from: ${validStatuses.join(', ')}`, 400, 'INVALID_STATUS');
    }

    const order = await Order.findById(id);
    if (!order) {
      return errorResponse(res, 'Order not found', 404, 'NOT_FOUND');
    }

    order.orderStatus = orderStatus;
    if (orderStatus === 'Delivered') {
      order.paymentStatus = 'completed';
    }

    order.timeline.push({
      status: orderStatus,
      timestamp: new Date(),
      note: note || `Order marked as ${orderStatus}`
    });

    await order.save();

    return successResponse(res, order, `Order status updated to ${orderStatus}`);
  } catch (error) {
    return errorResponse(res, error.message, 500, 'UPDATE_ORDER_STATUS_FAILED');
  }
};

/**
 * @desc    Get order analytics stats (Admin)
 * @route   GET /api/admin/orders/stats
 * @access  Private/Admin
 */
const getOrderStats = async (req, res) => {
  try {
    const allOrders = await Order.find();

    const totalOrders = allOrders.length;
    const totalRevenue = allOrders.reduce((sum, ord) => sum + ord.totalAmount, 0);
    const placedCount = allOrders.filter(o => o.orderStatus === 'Placed').length;
    const processingCount = allOrders.filter(o => o.orderStatus === 'Processing').length;
    const shippedCount = allOrders.filter(o => o.orderStatus === 'Shipped').length;
    const deliveredCount = allOrders.filter(o => o.orderStatus === 'Delivered').length;

    return successResponse(res, {
      totalOrders,
      totalRevenue,
      averageOrderValue: totalOrders ? Math.round(totalRevenue / totalOrders) : 0,
      breakdown: {
        placed: placedCount,
        processing: processingCount,
        shipped: shippedCount,
        delivered: deliveredCount
      }
    }, 'Order stats retrieved');
  } catch (error) {
    return errorResponse(res, error.message, 500, 'STATS_FAILED');
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
  getOrderStats
};
