const Cart = require('../models/Cart');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const getCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [] });
    }
    return successResponse(res, cart.items, 'Cart retrieved');
  } catch (error) {
    return errorResponse(res, error.message, 500, 'GET_CART_FAILED');
  }
};

const addToCart = async (req, res) => {
  try {
    const { productId, name, price, quantity = 1, size = 'L', color = 'Standard', image = '' } = req.body;

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [] });
    }

    const itemIndex = cart.items.findIndex(
      item => item.productId === productId && item.size === size && item.color === color
    );

    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += Number(quantity);
    } else {
      cart.items.push({
        productId,
        name: name || 'Streetwear Item',
        price: Number(price) || 999,
        quantity: Number(quantity),
        size,
        color,
        image
      });
    }

    await cart.save();
    return successResponse(res, cart.items, 'Added to cart');
  } catch (error) {
    return errorResponse(res, error.message, 500, 'ADD_CART_FAILED');
  }
};

const updateCartItem = async (req, res) => {
  try {
    const { itemId } = req.params;
    const { quantity } = req.body;

    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return errorResponse(res, 'Cart not found', 404, 'NOT_FOUND');

    const item = cart.items.id(itemId);
    if (!item) return errorResponse(res, 'Item not found in cart', 404, 'NOT_FOUND');

    if (Number(quantity) <= 0) {
      cart.items.pull(itemId);
    } else {
      item.quantity = Number(quantity);
    }

    await cart.save();
    return successResponse(res, cart.items, 'Cart item updated');
  } catch (error) {
    return errorResponse(res, error.message, 500, 'UPDATE_CART_FAILED');
  }
};

const removeFromCart = async (req, res) => {
  try {
    const { itemId } = req.params;
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return errorResponse(res, 'Cart not found', 404, 'NOT_FOUND');

    cart.items.pull(itemId);
    await cart.save();
    return successResponse(res, cart.items, 'Item removed from cart');
  } catch (error) {
    return errorResponse(res, error.message, 500, 'REMOVE_CART_FAILED');
  }
};

const clearCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (cart) {
      cart.items = [];
      await cart.save();
    }
    return successResponse(res, [], 'Cart cleared');
  } catch (error) {
    return errorResponse(res, error.message, 500, 'CLEAR_CART_FAILED');
  }
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart
};
