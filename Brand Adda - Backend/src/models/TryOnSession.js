const mongoose = require('mongoose');

const tryOnSessionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    index: true
  },
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
    index: true
  },
  garmentType: {
    type: String,
    default: 'T-shirts'
  },
  status: {
    type: String,
    enum: ['started', 'completed', 'failed'],
    default: 'started'
  },
  addedToCart: {
    type: Boolean,
    default: false
  },
  purchased: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('TryOnSession', tryOnSessionSchema);
