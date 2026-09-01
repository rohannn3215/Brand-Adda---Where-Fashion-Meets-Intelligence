const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminIntelligence.controller');
const { protect, admin } = require('../middleware/auth.middleware');

router.get('/overview', adminController.getOverview);
router.get('/sales', adminController.getSales);
router.get('/products', adminController.getProducts);
router.get('/forecast', adminController.getForecast);
router.get('/customers', adminController.getCustomers);
router.get('/insights', adminController.getInsights);
router.post('/ask', adminController.askCopilot);

module.exports = router;
