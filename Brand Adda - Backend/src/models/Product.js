const mongoose = require('mongoose');

const variantSchema = new mongoose.Schema({
  color: { type: String, required: true },
  size: { type: String, required: true },
  stock: { type: Number, required: true, default: 0 }
}, { _id: false });

const colorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  hex: { type: String, default: '#000000' }
}, { _id: false });

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Product description is required']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    index: true
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: 0
  },
  compareAtPrice: {
    type: Number,
    default: 0
  },
  discountPercentage: {
    type: Number,
    default: 0
  },
  images: [{
    type: String,
    required: true
  }],
  colors: [colorSchema],
  sizes: [{
    type: String,
    required: true
  }],
  variants: [variantSchema],
  tags: [{
    type: String,
    index: true
  }],
  material: {
    type: String,
    default: '100% Combed Cotton'
  },
  fit: {
    type: String,
    default: 'Regular Fit'
  },
  occasion: [{
    type: String,
    index: true
  }],
  gender: {
    type: String,
    enum: ['men', 'women', 'unisex'],
    default: 'unisex'
  },
  stock: {
    type: Number,
    required: true,
    default: 10
  },
  rating: {
    type: Number,
    default: 4.5,
    min: 0,
    max: 5
  },
  reviewCount: {
    type: Number,
    default: 0
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  isNewArrival: {
    type: Boolean,
    default: true
  },
  isBestSeller: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  },
  virtualTryOn: {
    enabled: { type: Boolean, default: false },
    garmentImage: { type: String, default: '' },
    transparentGarmentImage: { type: String, default: '' },
    garmentType: { type: String, default: 'T-shirts' },
    anchorPoints: {
      leftShoulder: { type: Number, default: 0.35 },
      rightShoulder: { type: Number, default: 0.65 },
      leftHip: { type: Number, default: 0.40 },
      rightHip: { type: Number, default: 0.60 }
    }
  },
  sizeChart: {
    S: { chest: { type: Number, default: 36 }, length: { type: Number, default: 27 } },
    M: { chest: { type: Number, default: 38 }, length: { type: Number, default: 28 } },
    L: { chest: { type: Number, default: 40 }, length: { type: Number, default: 29 } },
    XL: { chest: { type: Number, default: 42 }, length: { type: Number, default: 30 } },
    XXL: { chest: { type: Number, default: 44 }, length: { type: Number, default: 31 } }
  },
  styleMetadata: {
    style: { type: String, default: 'Streetwear' },
    color: { type: String, default: 'Black' },
    occasion: { type: String, default: 'Casual' },
    fit: { type: String, default: 'Oversized' },
    season: { type: String, default: 'All-Season' },
    gender: { type: String, default: 'unisex' }
  }
}, {
  timestamps: true
});

// Text index for search
productSchema.index({
  name: 'text',
  description: 'text',
  tags: 'text',
  category: 'text',
  material: 'text',
  fit: 'text'
});

module.exports = mongoose.model('Product', productSchema);
