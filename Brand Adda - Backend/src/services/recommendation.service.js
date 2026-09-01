const Product = require('../models/Product');

class RecommendationService {
  async rankProductsForPreferences(preferences) {
    const { occasion, style, colors = [], categories = [], maxBudget, fit } = preferences;

    const queryFilter = { isActive: true };
    if (maxBudget && maxBudget > 0) {
      queryFilter.price = { $lte: Number(maxBudget) };
    }

    let products = await Product.find(queryFilter);

    // If no products match strict budget, fallback to finding all active products
    if (!products || products.length === 0) {
      products = await Product.find({ isActive: true });
    }

    const scoredProducts = products.map(product => {
      let styleMatch = 0;
      let categoryMatch = 0;
      let colorMatch = 0;
      let occasionMatch = 0;
      let budgetMatch = 0;

      // Style scoring
      if (style) {
        const styleLower = style.toLowerCase();
        const tagsString = (product.tags || []).join(' ').toLowerCase();
        if (tagsString.includes(styleLower) || product.fit.toLowerCase().includes(styleLower)) {
          styleMatch = 1.0;
        } else if (tagsString.length > 0) {
          styleMatch = 0.5;
        }
      } else {
        styleMatch = 0.7;
      }

      // Category scoring
      if (categories && categories.length > 0) {
        const catMatched = categories.some(cat =>
          product.category.toLowerCase().includes(cat.toLowerCase())
        );
        categoryMatch = catMatched ? 1.0 : 0.2;
      } else {
        categoryMatch = 0.7;
      }

      // Color scoring
      if (colors && colors.length > 0) {
        const colorMatched = colors.some(col =>
          product.colors.some(c => c.name.toLowerCase().includes(col.toLowerCase())) ||
          product.name.toLowerCase().includes(col.toLowerCase())
        );
        colorMatch = colorMatched ? 1.0 : 0.3;
      } else {
        colorMatch = 0.7;
      }

      // Occasion scoring
      if (occasion) {
        const occLower = occasion.toLowerCase();
        const occMatched = (product.occasion || []).some(o => o.toLowerCase().includes(occLower)) ||
          product.description.toLowerCase().includes(occLower);
        occasionMatch = occMatched ? 1.0 : 0.4;
      } else {
        occasionMatch = 0.7;
      }

      // Budget scoring
      if (maxBudget && maxBudget > 0) {
        if (product.price <= maxBudget) {
          const ratio = product.price / maxBudget;
          budgetMatch = 1.0 - Math.abs(0.7 - ratio);
        } else {
          budgetMatch = 0.0;
        }
      } else {
        budgetMatch = 0.8;
      }

      const totalScore = (
        0.30 * styleMatch +
        0.25 * categoryMatch +
        0.20 * colorMatch +
        0.15 * occasionMatch +
        0.10 * budgetMatch
      );

      return {
        product,
        score: totalScore
      };
    });

    // Sort descending by score
    scoredProducts.sort((a, b) => b.score - a.score);

    return scoredProducts.map(sp => sp.product);
  }
}

module.exports = new RecommendationService();
