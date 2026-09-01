const { GoogleGenerativeAI } = require('@google/generative-ai');
const AIProvider = require('./AIProvider');
const env = require('../../config/env');
const logger = require('../../utils/logger');

class GeminiProvider extends AIProvider {
  constructor() {
    super();
    this.apiKey = env.GEMINI_API_KEY;
    this.modelName = env.GEMINI_MODEL || 'gemini-2.5-flash';
    if (this.apiKey && this.apiKey !== 'mock_or_real_gemini_key') {
      try {
        const genAI = new GoogleGenerativeAI(this.apiKey);
        this.model = genAI.getGenerativeModel({ model: this.modelName });
      } catch (err) {
        logger.warn('Failed to initialize GoogleGenerativeAI instance:', err.message);
        this.model = null;
      }
    } else {
      this.model = null;
    }
  }

  async generateText(prompt, options = {}) {
    if (!this.model) {
      logger.info('Gemini API Key not set or mock mode active. Using fallback response.');
      return options.fallbackText || 'Brand Adda AI is ready to assist you!';
    }
    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      logger.error('Gemini generateText Error:', error.message);
      return options.fallbackText || 'Brand Adda AI is taking a moment. Please try again.';
    }
  }

  async generateJSON(prompt, options = {}) {
    if (!this.model) {
      return options.fallbackJSON || { success: false, message: 'AI fallback mode active' };
    }
    try {
      const fullPrompt = `${prompt}\n\nRespond strictly with valid JSON only. Do not include markdown code block formatting or backticks.`;
      const result = await this.model.generateContent(fullPrompt);
      const text = result.response.text();
      const cleaned = text.replace(/```json/gi, '').replace(/```/g, '').trim();
      return JSON.parse(cleaned);
    } catch (error) {
      logger.error('Gemini generateJSON Error:', error.message);
      return options.fallbackJSON || { success: false, error: error.message };
    }
  }
}

module.exports = GeminiProvider;
