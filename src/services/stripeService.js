// src/services/stripeService.js

const Stripe = require('stripe');
const config = require('../config/config');
const logger = require('../utils/logger');

const stripe = Stripe(config.stripe.secretKey);

class StripeService {
    /**
     * Create a new customer in Stripe.
     * @param {string} email - Customer email
     * @param {string} paymentMethodId - Stripe payment method ID
     * @returns {Object} Stripe customer object
     */
    async createCustomer(email, paymentMethodId) {
        const customer = await stripe.customers.create({
            email,
            payment_method: paymentMethodId,
            invoice_settings: {
                default_payment_method: paymentMethodId,
            },
        });

        logger.info(`Stripe customer created: ${customer.id}`);
        return customer;
    }

    /**
     * Create a payment intent.
     * @param {number} amount - Amount in smallest currency unit (e.g., cents)
     * @param {string} currency - Currency code (e.g., 'usd')
     * @param {string} customerId - Stripe customer ID
     * @param {string} paymentMethodId - Stripe payment method ID
     * @returns {Object} Stripe PaymentIntent object
     */
    async createPaymentIntent(amount, currency, customerId, paymentMethodId) {
        const paymentIntent = await stripe.paymentIntents.create({
            amount,
            currency,
            customer: customerId,
            payment_method: paymentMethodId,
            off_session: true,
            confirm: true,
        });

        logger.info(`Payment intent created: ${paymentIntent.id}`);
        return paymentIntent;
    }

    /**
     * Retrieve a Stripe customer by ID.
     * @param {string} customerId
     * @returns {Object} Stripe customer object
     */
    async retrieveCustomer(customerId) {
        return await stripe.customers.retrieve(customerId);
    }

    /**
     * Create a subscription for a customer.
     * @param {string} customerId - Stripe customer ID
     * @param {string} priceId - Stripe price ID
     * @returns {Object} Stripe subscription object
     */
    async createSubscription(customerId, priceId) {
        const subscription = await stripe.subscriptions.create({
            customer: customerId,
            items: [{ price: priceId }],
            expand: ['latest_invoice.payment_intent'],
        });

        logger.info(`Subscription created: ${subscription.id}`);
        return subscription;
    }

    /**
     * Construct a webhook event from request body and signature.
     * @param {Buffer} body - Raw request body
     * @param {string} signature - Stripe-Signature header
     * @returns {Object} Stripe event object
     */
    constructWebhookEvent(body, signature) {
        return stripe.webhooks.constructEvent(
            body,
            signature,
            config.stripe.webhookSecret
        );
    }

    /**
     * Handle incoming Stripe webhook events.
     * @param {Object} event - Stripe event object
     */
    async handleWebhookEvent(event) {
        switch (event.type) {
            case 'payment_intent.succeeded': {
                const paymentIntent = event.data.object;
                logger.info(`Payment succeeded: ${paymentIntent.id}`);
                // TODO: Update order status in database
                break;
            }
            case 'payment_intent.payment_failed': {
                const paymentIntent = event.data.object;
                logger.warn(`Payment failed: ${paymentIntent.id}`);
                // TODO: Notify customer of failed payment
                break;
            }
            case 'invoice.payment_succeeded': {
                const invoice = event.data.object;
                logger.info(`Invoice payment succeeded: ${invoice.id}`);
                // TODO: Handle subscription renewal
                break;
            }
            default:
                logger.debug(`Unhandled Stripe event type: ${event.type}`);
        }
    }
}

module.exports = new StripeService();
