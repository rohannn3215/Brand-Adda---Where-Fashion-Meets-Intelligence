const Product = require('../models/Product');
const GeminiProvider = require('./ai/GeminiProvider');
const sizePrompt = require('./ai/prompts/size.prompt');

class SizingService {
  constructor() {
    this.aiProvider = new GeminiProvider();
  }

  calculateRecommendedSize(heightCm, weightKg, usualSize, fitPreference) {
    // Height & Weight BMI based sizing logic
    const heightM = heightCm / 100;
    const bmi = weightKg / (heightM * heightM);

    let baseSize = usualSize || 'M';

    if (bmi < 20) baseSize = heightCm > 178 ? 'M' : 'S';
    else if (bmi < 24) baseSize = heightCm > 180 ? 'L' : 'M';
    else if (bmi < 28) baseSize = heightCm > 182 ? 'XL' : 'L';
    else baseSize = 'XXL';

    // Adjust based on fit preference
    const sizesPill = ['S', 'M', 'L', 'XL', 'XXL'];
    let idx = sizesPill.indexOf(baseSize);

    if (fitPreference === 'Oversized' || fitPreference === 'Relaxed') {
      idx = Math.min(sizesPill.length - 1, idx + 1);
    } else if (fitPreference === 'Slim') {
      idx = Math.max(0, idx - 1);
    }

    const recommendedSize = sizesPill[idx];
    const confidence = Math.min(96, Math.max(85, Math.round(92 - Math.abs(bmi - 22) * 0.8)));

    return {
      recommendedSize,
      confidenceScore: `${confidence}%`,
      baseSize,
      fitPreference: fitPreference || 'Relaxed'
    };
  }

  async getRecommendation(productId, userInputs) {
    const { height, weight, usualSize, preferredFit } = userInputs;
    const heightNum = Number(height) || 175;
    const weightNum = Number(weight) || 72;

    const calcResult = this.calculateRecommendedSize(heightNum, weightNum, usualSize, preferredFit);

    let productDetails = { name: 'Brand Adda Garment', category: 'Oversized T-Shirts' };
    if (productId) {
      const prod = await Product.findById(productId).select('name category fit sizeChart').lean();
      if (prod) productDetails = prod;
    }

    const defaultExplanation = `Based on your height (${heightNum} cm), weight (${weightNum} kg), and preference for a ${preferredFit || 'relaxed'} silhouette, size ${calcResult.recommendedSize} will deliver the ideal proportioned fit.`;

    if (!this.aiProvider.model) {
      return { ...calcResult, explanation: defaultExplanation, productDetails };
    }

    try {
      const prompt = sizePrompt.buildSizePrompt(calcResult, productDetails, userInputs);
      const text = await this.aiProvider.generateText(prompt, { fallbackText: defaultExplanation });
      return { ...calcResult, explanation: text, productDetails };
    } catch {
      return { ...calcResult, explanation: defaultExplanation, productDetails };
    }
  }
}

module.exports = new SizingService();
