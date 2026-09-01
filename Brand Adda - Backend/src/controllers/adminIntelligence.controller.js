const adminIntelligenceService = require('../services/adminIntelligence.service');

exports.getOverview = async (req, res) => {
  try {
    const data = await adminIntelligenceService.getOverviewMetrics();
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getSales = async (req, res) => {
  try {
    const { period } = req.query;
    const data = await adminIntelligenceService.getSalesIntelligence(period);
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getProducts = async (req, res) => {
  try {
    const data = await adminIntelligenceService.getProductIntelligence();
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getForecast = async (req, res) => {
  try {
    const data = await adminIntelligenceService.getDemandForecast();
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getCustomers = async (req, res) => {
  try {
    const data = await adminIntelligenceService.getCustomerBehaviorFunnel();
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getInsights = async (req, res) => {
  try {
    const data = await adminIntelligenceService.generateAIBusinessInsights();
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.askCopilot = async (req, res) => {
  try {
    const { query } = req.body;
    if (!query) {
      return res.status(400).json({ success: false, message: 'Query is required' });
    }
    const result = await adminIntelligenceService.askBusinessCopilot(query);
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
