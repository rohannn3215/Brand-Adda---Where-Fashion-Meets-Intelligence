const express = require('express');
const router = express.Router();
const tryonController = require('../controllers/tryon.controller');

router.get('/products', tryonController.getTryOnProducts);
router.post('/session', tryonController.startSession);
router.post('/:id/complete', tryonController.completeSession);
router.post('/:id/add-to-cart', tryonController.trackAddToCart);

module.exports = router;
