const slugify = require('slugify');
const Product = require('../models/Product');
const { successResponse, errorResponse } = require('../utils/apiResponse');

/**
 * @desc    Get all products with category filtering and search
 * @route   GET /api/products
 * @access  Public
 */
const getProducts = async (req, res) => {
  try {
    const { category, search, q, sort, limit = 50 } = req.query;
    const filter = {};

    if (category && category !== 'All' && category !== 'all') {
      filter.category = category;
    }

    const searchTerm = search || q;
    if (searchTerm) {
      filter.$or = [
        { name: { $regex: searchTerm, $options: 'i' } },
        { description: { $regex: searchTerm, $options: 'i' } },
        { category: { $regex: searchTerm, $options: 'i' } },
        { badge: { $regex: searchTerm, $options: 'i' } }
      ];
    }

    let sortOption = { createdAt: -1 };
    if (sort === 'price-low') sortOption = { price: 1 };
    if (sort === 'price-high') sortOption = { price: -1 };
    if (sort === 'rating') sortOption = { rating: -1 };

    const products = await Product.find(filter)
      .sort(sortOption)
      .limit(parseInt(limit));

    return successResponse(res, products, `Fetched ${products.length} products`);
  } catch (error) {
    return errorResponse(res, error.message, 500, 'FETCH_PRODUCTS_FAILED');
  }
};

/**
 * @desc    Get single product by ID or slug
 * @route   GET /api/products/:id
 * @access  Public
 */
const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    let product;

    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      product = await Product.findById(id);
    } else {
      product = await Product.findOne({ $or: [{ slug: id }, { _id: id }] });
    }

    if (!product) {
      return errorResponse(res, 'Product not found', 404, 'NOT_FOUND');
    }

    return successResponse(res, product, 'Product retrieved');
  } catch (error) {
    return errorResponse(res, error.message, 500, 'FETCH_PRODUCT_FAILED');
  }
};

/**
 * @desc    Create product (Admin)
 * @route   POST /api/products
 * @access  Private/Admin
 */
const createProduct = async (req, res) => {
  try {
    const {
      name,
      category,
      price,
      originalPrice,
      badge,
      image,
      secondaryImage,
      description,
      stockCount,
      sizes,
      colors,
      fit
    } = req.body;

    if (!name || !category || !price || !image) {
      return errorResponse(res, 'Name, category, price, and primary image are required', 400, 'VALIDATION_ERROR');
    }

    const slug = slugify(name, { lower: true, strict: true }) + '-' + Math.floor(1000 + Math.random() * 9000);

    const product = await Product.create({
      name: name.trim(),
      slug,
      category,
      price: Number(price),
      originalPrice: originalPrice ? Number(originalPrice) : Math.round(Number(price) * 1.5),
      badge: badge || 'New Drop',
      image: image.trim(),
      secondaryImage: secondaryImage ? secondaryImage.trim() : image.trim(),
      images: [image.trim(), ...(secondaryImage ? [secondaryImage.trim()] : [])],
      description: description || 'Premium Brand Adda streetwear essential crafted with heavyweight fabrics.',
      stockCount: stockCount !== undefined ? Number(stockCount) : 40,
      inStock: stockCount !== undefined ? Number(stockCount) > 0 : true,
      sizes: sizes && sizes.length > 0 ? sizes : ['S', 'M', 'L', 'XL'],
      colors: colors && colors.length > 0 ? colors : [{ name: 'Obsidian Black', hex: '#111111' }],
      fit: fit || 'Oversized Street Fit'
    });

    return successResponse(res, product, 'Product added to catalogue successfully', 201);
  } catch (error) {
    return errorResponse(res, error.message, 500, 'CREATE_PRODUCT_FAILED');
  }
};

/**
 * @desc    Update product (Admin)
 * @route   PUT /api/products/:id
 * @access  Private/Admin
 */
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    let product = await Product.findById(id);
    if (!product) {
      return errorResponse(res, 'Product not found', 404, 'NOT_FOUND');
    }

    const updates = { ...req.body };

    if (updates.name && updates.name !== product.name) {
      updates.slug = slugify(updates.name, { lower: true, strict: true }) + '-' + Math.floor(1000 + Math.random() * 9000);
    }

    if (updates.stockCount !== undefined) {
      updates.inStock = Number(updates.stockCount) > 0;
    }

    product = await Product.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true
    });

    return successResponse(res, product, 'Product updated successfully');
  } catch (error) {
    return errorResponse(res, error.message, 500, 'UPDATE_PRODUCT_FAILED');
  }
};

/**
 * @desc    Delete product (Admin)
 * @route   DELETE /api/products/:id
 * @access  Private/Admin
 */
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return errorResponse(res, 'Product not found', 404, 'NOT_FOUND');
    }

    return successResponse(res, { id: product._id }, 'Product removed from catalogue');
  } catch (error) {
    return errorResponse(res, error.message, 500, 'DELETE_PRODUCT_FAILED');
  }
};

/**
 * @desc    Get Catalogue Summary Category-wise (Admin)
 * @route   GET /api/admin/catalogue/summary
 * @access  Private/Admin
 */
const getCatalogueSummary = async (req, res) => {
  try {
    const categories = ['Oversized T-Shirts', 'Shirts', 'Jeans', 'Accessories'];
    const summary = {};

    for (const cat of categories) {
      const count = await Product.countDocuments({ category: cat });
      const inStockCount = await Product.countDocuments({ category: cat, inStock: true });
      summary[cat] = {
        total: count,
        inStock: inStockCount
      };
    }

    const totalProducts = await Product.countDocuments();
    const lowStockProducts = await Product.countDocuments({ stockCount: { $lte: 10 } });

    return successResponse(res, {
      totalProducts,
      lowStockProducts,
      byCategory: summary
    }, 'Catalogue summary retrieved');
  } catch (error) {
    return errorResponse(res, error.message, 500, 'SUMMARY_FAILED');
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getCatalogueSummary
};
