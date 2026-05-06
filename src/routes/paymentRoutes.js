// src/routes/paymentRoutes.js

const express = require('express');
const paymentController = require('../controllers/paymentController');
const { authenticate } = require('../middlewares/authMiddleware');

const router = express.Router();

// All payment routes require authentication
router.post('/customer', authenticate, paymentController.createCustomer);
router.post('/pay', authenticate, paymentController.processPayment);
router.post('/subscribe', authenticate, paymentController.createSubscription);

module.exports = router;
