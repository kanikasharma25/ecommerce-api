// src/routes/webhookRoutes.js

const express = require('express');
const stripeService = require('../services/stripeService');
const logger = require('../utils/logger');

const router = express.Router();

/**
 * POST /api/v1/webhooks/stripe
 * Stripe webhook endpoint.
 * IMPORTANT: This route uses express.raw() for body parsing
 * because Stripe requires the raw body for signature verification.
 */
router.post(
    '/stripe',
    express.raw({ type: 'application/json' }),
    async (req, res) => {
        const sig = req.headers['stripe-signature'];

        let event;

        try {
            event = stripeService.constructWebhookEvent(req.body, sig);
        } catch (err) {
            logger.warn(`Webhook signature verification failed: ${err.message}`);
            return res.status(400).json({ error: `Webhook Error: ${err.message}` });
        }

        try {
            await stripeService.handleWebhookEvent(event);
            res.json({ received: true });
        } catch (err) {
            logger.error(`Webhook handler error: ${err.message}`);
            res.status(500).json({ error: 'Webhook handler failed.' });
        }
    }
);

module.exports = router;
