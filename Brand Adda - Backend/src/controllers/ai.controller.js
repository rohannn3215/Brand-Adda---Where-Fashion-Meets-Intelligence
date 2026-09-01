const aiService = require('../services/ai.service');
const searchService = require('../services/search.service');
const sizingService = require('../services/sizing.service');
const AIInteraction = require('../models/AIInteraction');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const naturalSearch = async (req, res, next) => {
  try {
    const { query } = req.body;
    const interpretedQuery = await aiService.searchProductsWithAI(query);
    const searchString = [
      interpretedQuery.category,
      ...(interpretedQuery.keywords || []),
      ...(interpretedQuery.colors || []),
      ...(interpretedQuery.style || []),
      ...(interpretedQuery.occasion || [])
    ].filter(Boolean).join(' ');

    const searchResults = await searchService.searchProducts(searchString || query, { maxPrice: interpretedQuery.maxPrice });

    await AIInteraction.create({
      user: req.user ? req.user._id : null,
      query,
      extractedPreferences: interpretedQuery,
      recommendedProductIds: searchResults.products.slice(0, 10).map(p => p._id),
      featureType: 'natural-search'
    }).catch(err => console.error('AI Search Log Error:', err.message));

    return successResponse(res, {
      interpretedQuery,
      products: searchResults.products
    }, 'AI search completed');
  } catch (error) {
    next(error);
  }
};

const getRecommendedSize = async (req, res, next) => {
  try {
    const { productId, height, weight, usualSize, preferredFit } = req.body;
    const result = await sizingService.getRecommendation(productId, { height, weight, usualSize, preferredFit });
    return successResponse(res, result, 'Size recommendation calculated');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  naturalSearch,
  getRecommendedSize
};
