const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const getCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [] });
    }
    return successResponse(res, cart);
  } catch (error) {
    next(error);
  }
};

const addToCart = async (req, res, next) => {
  try {
    const { productId, quantity = 1, size = 'L', color = 'Black' } = req.body;

    const product = await Product.findById(productId);
    if (!product || !product.isActive) {
      return errorResponse(res, 'Product not available', 404, 'PRODUCT_NOT_FOUND');
    }

    if (!product.sizes.includes(size)) {
      return errorResponse(res, `Size ${size} not available for this product`, 400, 'INVALID_SIZE');
    }

    if (product.stock < quantity) {
      return errorResponse(res, 'Insufficient stock', 400, 'INSUFFICIENT_STOCK');
    }

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = new Cart({ user: req.user._id, items: [] });
    }

    const existingIndex = cart.items.findIndex(
      item => item.product.toString() === productId && item.size === size && item.color === color
    );

    if (existingIndex > -1) {
      cart.items[existingIndex].quantity += quantity;
      cart.items[existingIndex].priceAtAddition = product.price;
    } else {
      cart.items.push({
        product: productId,
        quantity,
        size,
        color,
        priceAtAddition: product.price
      });
    }

    await cart.save();
    cart = await Cart.findById(cart._id).populate('items.product');

    return successResponse(res, cart, 'Item added to cart');
  } catch (error) {
    next(error);
  }
};

const updateCartItem = async (req, res, next) => {
  try {
    const { itemId } = req.params;
    const { quantity } = req.body;

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return errorResponse(res, 'Cart not found', 404, 'CART_NOT_FOUND');

    const item = cart.items.id(itemId);
    if (!item) return errorResponse(res, 'Cart item not found', 404, 'ITEM_NOT_FOUND');

    if (quantity <= 0) {
      cart.items.pull(itemId);
    } else {
      item.quantity = quantity;
    }

    await cart.save();
    cart = await Cart.findById(cart._id).populate('items.product');
    return successResponse(res, cart, 'Cart updated');
  } catch (error) {
    next(error);
  }
};

const removeFromCart = async (req, res, next) => {
  try {
    const { itemId } = req.params;
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return errorResponse(res, 'Cart not found', 404, 'CART_NOT_FOUND');

    cart.items.pull(itemId);
    await cart.save();
    cart = await Cart.findById(cart._id).populate('items.product');
    return successResponse(res, cart, 'Item removed from cart');
  } catch (error) {
    next(error);
  }
};

const clearCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id });
    if (cart) {
      cart.items = [];
      await cart.save();
    }
    return successResponse(res, cart, 'Cart cleared');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart
};
