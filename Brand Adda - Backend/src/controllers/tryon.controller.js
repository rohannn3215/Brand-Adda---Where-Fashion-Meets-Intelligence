const virtualTryOnService = require('../services/virtualTryOn/virtualTryOn.service');

exports.getTryOnProducts = async (req, res) => {
  try {
    const products = await virtualTryOnService.getTryOnProducts();
    res.json({ success: true, data: products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.startSession = async (req, res) => {
  try {
    const { productId } = req.body;
    const userId = req.user ? req.user._id : null;
    const result = await virtualTryOnService.startSession(userId, productId);
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.completeSession = async (req, res) => {
  try {
    const { id } = req.params;
    const { snapshotUrl } = req.body;
    const result = await virtualTryOnService.completeSession(id, snapshotUrl);
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.trackAddToCart = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await virtualTryOnService.trackAddToCart(id);
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
