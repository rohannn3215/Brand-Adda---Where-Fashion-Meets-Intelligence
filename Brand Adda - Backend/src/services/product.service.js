const Product = require('../models/Product');
const slugify = require('slugify');

class ProductService {
  async getProducts(queryParams = {}) {
    const page = parseInt(queryParams.page) || 1;
    const limit = parseInt(queryParams.limit) || 20;
    const skip = (page - 1) * limit;

    const filter = { isActive: true };

    if (queryParams.category && queryParams.category !== 'All') {
      filter.category = new RegExp(`^${queryParams.category}$`, 'i');
    }

    if (queryParams.minPrice || queryParams.maxPrice) {
      filter.price = {};
      if (queryParams.minPrice) filter.price.$gte = Number(queryParams.minPrice);
      if (queryParams.maxPrice) filter.price.$lte = Number(queryParams.maxPrice);
    }

    if (queryParams.color) {
      filter['colors.name'] = new RegExp(queryParams.color, 'i');
    }

    if (queryParams.size) {
      filter.sizes = queryParams.size;
    }

    if (queryParams.rating) {
      filter.rating = { $gte: Number(queryParams.rating) };
    }

    let sort = { createdAt: -1 };
    if (queryParams.sort) {
      if (queryParams.sort === 'price_asc') sort = { price: 1 };
      else if (queryParams.sort === 'price_desc') sort = { price: -1 };
      else if (queryParams.sort === 'rating_desc') sort = { rating: -1 };
      else if (queryParams.sort === 'popular') sort = { reviewCount: -1 };
    }

    const products = await Product.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(limit);

    const total = await Product.countDocuments(filter);

    return {
      products,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    };
  }

  async getProductById(id) {
    const product = await Product.findById(id);
    if (!product) {
      const error = new Error('Product not found');
      error.statusCode = 404;
      error.errorCode = 'PRODUCT_NOT_FOUND';
      throw error;
    }
    return product;
  }

  async getProductBySlug(slug) {
    const product = await Product.findOne({ slug, isActive: true });
    if (!product) {
      const error = new Error('Product not found');
      error.statusCode = 404;
      error.errorCode = 'PRODUCT_NOT_FOUND';
      throw error;
    }
    return product;
  }

  async createProduct(data) {
    const slug = slugify(data.name, { lower: true, strict: true }) + '-' + Date.now();
    const discountPercentage = data.compareAtPrice && data.compareAtPrice > data.price
      ? Math.round(((data.compareAtPrice - data.price) / data.compareAtPrice) * 100)
      : 0;

    const product = await Product.create({
      ...data,
      slug,
      discountPercentage
    });
    return product;
  }

  async updateProduct(id, data) {
    if (data.name) {
      data.slug = slugify(data.name, { lower: true, strict: true }) + '-' + Date.now();
    }
    if (data.compareAtPrice && data.price) {
      data.discountPercentage = Math.round(((data.compareAtPrice - data.price) / data.compareAtPrice) * 100);
    }
    const product = await Product.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    if (!product) {
      const error = new Error('Product not found');
      error.statusCode = 404;
      error.errorCode = 'PRODUCT_NOT_FOUND';
      throw error;
    }
    return product;
  }

  async deleteProduct(id) {
    const product = await Product.findByIdAndDelete(id);
    if (!product) {
      const error = new Error('Product not found');
      error.statusCode = 404;
      error.errorCode = 'PRODUCT_NOT_FOUND';
      throw error;
    }
    return product;
  }
}

module.exports = new ProductService();
