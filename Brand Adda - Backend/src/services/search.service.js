const Product = require('../models/Product');

class SearchService {
  async searchProducts(query, params = {}) {
    const page = parseInt(params.page) || 1;
    const limit = parseInt(params.limit) || 20;
    const skip = (page - 1) * limit;

    if (!query || !query.trim()) {
      const products = await Product.find({ isActive: true }).limit(limit);
      return { products, total: products.length };
    }

    const regexQuery = new RegExp(query.trim(), 'i');

    const filter = {
      isActive: true,
      $or: [
        { name: regexQuery },
        { description: regexQuery },
        { category: regexQuery },
        { tags: regexQuery },
        { material: regexQuery },
        { fit: regexQuery },
        { occasion: regexQuery },
        { 'colors.name': regexQuery }
      ]
    };

    if (params.minPrice || params.maxPrice) {
      filter.price = {};
      if (params.minPrice) filter.price.$gte = Number(params.minPrice);
      if (params.maxPrice) filter.price.$lte = Number(params.maxPrice);
    }

    const products = await Product.find(filter)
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
}

module.exports = new SearchService();
