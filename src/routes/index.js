// src/routes/index.js

const express = require('express');
const userRoutes = require('./userRoutes');
const productRoutes = require('./productRoutes');
const paymentRoutes = require('./paymentRoutes');
const webhookRoutes = require('./webhookRoutes');

const router = express.Router();

// API routes
router.use('/users', userRoutes);
router.use('/products', productRoutes);
router.use('/payments', paymentRoutes);
router.use('/webhooks', webhookRoutes);

module.exports = router;
