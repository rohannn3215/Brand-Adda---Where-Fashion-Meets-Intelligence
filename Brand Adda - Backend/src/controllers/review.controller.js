const Review = require('../models/Review');
const Order = require('../models/Order');
const Product = require('../models/Product');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const getProductReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ product: req.params.id })
      .populate('user', 'name avatar')
      .sort({ createdAt: -1 });
    return successResponse(res, reviews);
  } catch (error) {
    next(error);
  }
};

const createReview = async (req, res, next) => {
  try {
    const productId = req.params.id;
    const { rating, title, comment, images } = req.body;

    // Check if user purchased and received this product
    const deliveredOrder = await Order.findOne({
      user: req.user._id,
      'items.product': productId,
      orderStatus: 'delivered'
    });

    if (!deliveredOrder) {
      return errorResponse(res, 'Only customers who purchased and received this product can leave a verified review.', 403, 'NOT_VERIFIED_PURCHASER');
    }

    const review = await Review.create({
      user: req.user._id,
      product: productId,
      order: deliveredOrder._id,
      rating,
      title,
      comment,
      images: images || [],
      isVerifiedPurchase: true
    });

    // Recalculate average rating & review count for Product
    const reviews = await Review.find({ product: productId });
    const totalRating = reviews.reduce((sum, r) => sum + r.rating, 0);
    const avgRating = Number((totalRating / reviews.length).toFixed(1));

    await Product.findByIdAndUpdate(productId, {
      rating: avgRating,
      reviewCount: reviews.length
    });

    return successResponse(res, review, 'Review submitted successfully', 201);
  } catch (error) {
    next(error);
  }
};

const updateReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) return errorResponse(res, 'Review not found', 404, 'REVIEW_NOT_FOUND');

    if (review.user.toString() !== req.user._id.toString()) {
      return errorResponse(res, 'Not authorized to edit this review', 403, 'FORBIDDEN');
    }

    Object.assign(review, req.body);
    await review.save();
    return successResponse(res, review, 'Review updated');
  } catch (error) {
    next(error);
  }
};

const deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) return errorResponse(res, 'Review not found', 404, 'REVIEW_NOT_FOUND');

    if (review.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return errorResponse(res, 'Not authorized', 403, 'FORBIDDEN');
    }

    await Review.findByIdAndDelete(req.params.id);
    return successResponse(res, null, 'Review deleted');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProductReviews,
  createReview,
  updateReview,
  deleteReview
};
