const express = require('express');
const router = express.Router();
const aiController = require('../controllers/ai.controller');
const { optionalAuth } = require('../middleware/auth.middleware');
const { aiLimiter } = require('../middleware/rateLimit.middleware');

// Kept 3 core AI endpoints: AI Size Finder, Ask AI Search, Ask AI Assistant
router.post('/size', aiLimiter, optionalAuth, aiController.getRecommendedSize);
router.post('/search', aiLimiter, optionalAuth, aiController.naturalSearch);
router.post('/ask', aiLimiter, optionalAuth, aiController.naturalSearch);

module.exports = router;
