const Coupon = require('../models/Coupon');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const validateCoupon = async (req, res, next) => {
  try {
    const { code, amount } = req.body;
    if (!code) return errorResponse(res, 'Coupon code is required', 400, 'CODE_REQUIRED');

    const coupon = await Coupon.findOne({
      code: code.toUpperCase(),
      isActive: true,
      expiryDate: { $gte: new Date() }
    });

    if (!coupon) {
      return errorResponse(res, 'Invalid or expired coupon code', 404, 'INVALID_COUPON');
    }

    if (amount && amount < coupon.minimumOrderAmount) {
      return errorResponse(res, `Minimum order amount of ₹${coupon.minimumOrderAmount} required for this coupon`, 400, 'MINIMUM_AMOUNT_NOT_MET');
    }

    let discount = 0;
    if (coupon.type === 'percentage') {
      discount = (amount * coupon.value) / 100;
      if (coupon.maximumDiscount && discount > coupon.maximumDiscount) {
        discount = coupon.maximumDiscount;
      }
    } else if (coupon.type === 'fixed') {
      discount = coupon.value;
    }

    return successResponse(res, {
      code: coupon.code,
      type: coupon.type,
      value: coupon.value,
      discount: Math.round(discount)
    }, 'Coupon applied successfully');
  } catch (error) {
    next(error);
  }
};

const getCoupons = async (req, res, next) => {
  try {
    const coupons = await Coupon.find();
    return successResponse(res, coupons);
  } catch (error) {
    next(error);
  }
};

const createCoupon = async (req, res, next) => {
  try {
    const coupon = await Coupon.create(req.body);
    return successResponse(res, coupon, 'Coupon created', 201);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  validateCoupon,
  getCoupons,
  createCoupon
};
