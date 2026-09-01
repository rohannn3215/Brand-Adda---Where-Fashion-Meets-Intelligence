const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/review.controller');
const { requireAuth } = require('../middleware/auth.middleware');

router.get('/products/:id/reviews', reviewController.getProductReviews);
router.post('/products/:id/reviews', requireAuth, reviewController.createReview);
router.put('/reviews/:id', requireAuth, reviewController.updateReview);
router.delete('/reviews/:id', requireAuth, reviewController.deleteReview);

module.exports = router;
