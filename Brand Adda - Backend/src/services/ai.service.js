const { GoogleGenerativeAI } = require('@google/generative-ai');
const env = require('../config/env');
const logger = require('../utils/logger');

class AIService {
  constructor() {
    this.modelName = env.GEMINI_MODEL || 'gemini-2.5-flash';
    if (env.GEMINI_API_KEY && env.GEMINI_API_KEY !== 'mock_or_real_gemini_key') {
      try {
        this.genAI = new GoogleGenerativeAI(env.GEMINI_API_KEY);
      } catch (err) {
        logger.warn('Failed to initialize GoogleGenerativeAI instance:', err.message);
      }
    }
  }

  async extractFashionPreferences(userMessage, initialPreferences = {}) {
    const defaultResponse = {
      occasion: initialPreferences.occasion || "casual",
      style: initialPreferences.style || "streetwear",
      colors: [],
      categories: [],
      maxBudget: initialPreferences.budget || null,
      fit: null
    };

    // Extract basic rules deterministically if message mentions budget or colors
    const budgetMatch = userMessage.match(/(?:under|below|around|within|₹|\$)\s*(\d+)/i);
    if (budgetMatch && budgetMatch[1]) {
      defaultResponse.maxBudget = parseInt(budgetMatch[1], 10);
    }

    const knownColors = ["black", "white", "navy", "blue", "red", "green", "olive", "brown", "grey", "beige"];
    knownColors.forEach(color => {
      if (userMessage.toLowerCase().includes(color)) {
        if (!defaultResponse.colors.includes(color)) defaultResponse.colors.push(color);
      }
    });

    if (userMessage.toLowerCase().includes("party")) defaultResponse.occasion = "college party";
    if (userMessage.toLowerCase().includes("office") || userMessage.toLowerCase().includes("work")) defaultResponse.occasion = "office";
    if (userMessage.toLowerCase().includes("date")) defaultResponse.occasion = "date night";

    if (!this.genAI) {
      logger.info('Gemini API Key not set, using fast local intent extraction.');
      return defaultResponse;
    }

    try {
      const model = this.genAI.getGenerativeModel({
        model: this.modelName,
        generationConfig: { responseMimeType: "application/json" }
      });

      const prompt = `
You are Brand Adda's AI Fashion Stylist Preference Extractor.
User prompt: "${userMessage}"

Extract structured fashion preferences as a JSON object strictly matching this schema:
{
  "occasion": "string or null",
  "style": "string or null",
  "colors": ["string"],
  "categories": ["string"],
  "maxBudget": number or null,
  "fit": "string or null"
}
Do not invent facts. Return valid JSON only.
`;

      const result = await model.generateContent(prompt);
      const responseText = result.response.text();
      const parsed = JSON.parse(responseText);

      return {
        ...defaultResponse,
        ...parsed,
        maxBudget: parsed.maxBudget || defaultResponse.maxBudget
      };
    } catch (error) {
      logger.error('Gemini Preference Extraction Error:', error.message);
      return defaultResponse;
    }
  }

  async searchProductsWithAI(searchQuery) {
    const defaultParams = {
      category: null,
      colors: [],
      style: [],
      occasion: [],
      maxPrice: null,
      keywords: searchQuery.split(' ').filter(w => w.length > 2)
    };

    const budgetMatch = searchQuery.match(/(?:under|below|around|within|₹|\$)\s*(\d+)/i);
    if (budgetMatch && budgetMatch[1]) {
      defaultParams.maxPrice = parseInt(budgetMatch[1], 10);
    }

    if (!this.genAI) {
      return defaultParams;
    }

    try {
      const model = this.genAI.getGenerativeModel({
        model: this.modelName,
        generationConfig: { responseMimeType: "application/json" }
      });

      const prompt = `
Convert this fashion search query into structured search parameters: "${searchQuery}"
Return JSON only matching:
{
  "category": "string or null",
  "colors": ["string"],
  "style": ["string"],
  "occasion": ["string"],
  "maxPrice": number or null,
  "keywords": ["string"]
}
`;

      const result = await model.generateContent(prompt);
      const parsed = JSON.parse(result.response.text());
      return { ...defaultParams, ...parsed };
    } catch (error) {
      logger.error('Gemini Search Query Conversion Error:', error.message);
      return defaultParams;
    }
  }

  async generateOutfitSummary(query, selectedProducts) {
    const productNames = selectedProducts.map(p => `${p.name} (₹${p.price})`).join(', ');

    if (!this.genAI) {
      return {
        title: "Brand Adda Curated Fit",
        summary: `Handpicked outfit matching "${query}" from the Brand Adda catalog.`,
        reasoning: "Selected based on color compatibility, customer rating, and stated budget constraints."
      };
    }

    try {
      const model = this.genAI.getGenerativeModel({ model: this.modelName });
      const prompt = `
You are Brand Adda's AI Fashion Stylist. Tagline: "Wear Your Attitude."
User asked for: "${query}"
Matched REAL products from our catalog: ${productNames}

Write a short (2-3 sentences), stylish fashion commentary explaining why these pieces make a great outfit together.
Respond in plain text without Markdown markdown headers.
`;

      const result = await model.generateContent(prompt);
      return {
        title: "Brand Adda Signature Fit",
        summary: result.response.text().trim(),
        reasoning: "Curated for style harmony, material texture contrast, and optimal fit combination."
      };
    } catch (error) {
      logger.error('Gemini Outfit Summary Error:', error.message);
      return {
        title: "Brand Adda Curated Fit",
        summary: `Handpicked outfit matching "${query}" from the Brand Adda catalog.`,
        reasoning: "Selected based on style compatibility, rating, and budget constraints."
      };
    }
  }
}

module.exports = new AIService();
