// src/routes/index.js

const express = require('express');
const userRoutes = require('./userRoutes');
const productRoutes = require('./productRoutes');
const paymentRoutes = require('./paymentRoutes');
const webhookRoutes = require('./webhookRoutes');
const logRoutes = require('./logRoutes');

const router = express.Router();

// API routes
router.use('/users', userRoutes);
router.use('/products', productRoutes);
router.use('/payments', paymentRoutes);
router.use('/webhooks', webhookRoutes);
router.use('/logs', logRoutes);

module.exports = router;
