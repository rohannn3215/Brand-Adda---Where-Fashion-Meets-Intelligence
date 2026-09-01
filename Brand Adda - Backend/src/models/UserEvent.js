const mongoose = require('mongoose');

const userEventSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    index: true
  },
  eventType: {
    type: String,
    enum: [
      'product_view',
      'wishlist_add',
      'wishlist_remove',
      'cart_add',
      'purchase',
      'search',
      'ai_recommendation_click',
      'outfit_generated',
      'try_on',
      'size_recommendation'
    ],
    required: true,
    index: true
  },
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    index: true
  },
  metadata: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('UserEvent', userEventSchema);
