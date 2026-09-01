const mongoose = require('mongoose');

const aiInteractionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  query: {
    type: String,
    required: true
  },
  extractedPreferences: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  },
  recommendedProductIds: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  }],
  featureType: {
    type: String,
    enum: ['fashion-stylist', 'natural-search'],
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('AIInteraction', aiInteractionSchema);
