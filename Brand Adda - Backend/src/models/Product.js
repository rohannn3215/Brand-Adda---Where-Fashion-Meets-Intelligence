const mongoose = require('mongoose');

const colorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  hex: { type: String, required: true }
}, { _id: false });

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide product name'],
    trim: true
  },
  slug: {
    type: String,
    trim: true,
    index: true
  },
    category: {
    type: String,
    required: [true, 'Please specify category'],
    enum: ['T-Shirts', 'Oversized T-Shirts', 'Shirts', 'Pants', 'Jeans', 'Cargo Pants', 'Formal Pants', 'Ethnic Wear', 'Kurtas', 'Accessories'],
    index: true
  },
  price: {
    type: Number,
    required: [true, 'Please specify price'],
    min: [0, 'Price must be positive']
  },
  originalPrice: {
    type: Number,
    default: function() {
      return Math.round(this.price * 1.5);
    }
  },
  rating: {
    type: Number,
    default: 4.8,
    min: 1,
    max: 5
  },
  reviewsCount: {
    type: Number,
    default: 24
  },
  badge: {
    type: String,
    default: 'New Drop'
  },
  discount: {
    type: String,
    default: ''
  },
  image: {
    type: String,
    required: [true, 'Primary image is required']
  },
  secondaryImage: {
    type: String,
    default: ''
  },
  images: [{
    type: String
  }],
  colors: [colorSchema],
  sizes: [{
    type: String,
    enum: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '28', '30', '32', '34', '36', 'Free Size']
  }],
  fit: {
    type: String,
    default: 'Oversized Street Fit'
  },
  description: {
    type: String,
    required: [true, 'Please provide product description']
  },
  stockCount: {
    type: Number,
    default: 40,
    min: 0
  },
  inStock: {
    type: Boolean,
    default: true
  },
  virtualTryOn: {
    enabled: { type: Boolean, default: true },
    garmentType: { type: String, default: 'T-shirts' }
  }
}, {
  timestamps: true
});

// Auto-calculate discount percentage if not provided
productSchema.pre('save', function(next) {
  if (this.originalPrice && this.originalPrice > this.price) {
    const percent = Math.round(((this.originalPrice - this.price) / this.originalPrice) * 100);
    this.discount = `${percent}% OFF`;
  }
  next();
});

module.exports = mongoose.model('Product', productSchema);
