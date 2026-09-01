const express = require('express');
const router = express.Router();
const couponController = require('../controllers/coupon.controller');
const { requireAuth } = require('../middleware/auth.middleware');
const { requireAdmin } = require('../middleware/admin.middleware');

router.post('/validate', requireAuth, couponController.validateCoupon);
router.get('/', requireAuth, requireAdmin, couponController.getCoupons);
router.post('/', requireAuth, requireAdmin, couponController.createCoupon);

module.exports = router;
