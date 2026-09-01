const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const { requireAuth } = require('../middleware/auth.middleware');

router.use(requireAuth);
router.get('/profile', userController.getProfile);
router.put('/profile', userController.updateProfile);
router.post('/address', userController.addAddress);

module.exports = router;
