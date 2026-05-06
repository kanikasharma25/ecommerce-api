// src/controllers/paymentController.js

const stripeService = require('../services/stripeService');
const { STATUS_CODES } = require('../constants/statusCodes');

class PaymentController {
    /**
     * POST /api/v1/payments/customer
     * Create a Stripe customer.
     */
    async createCustomer(req, res, next) {
        try {
            const { email, paymentMethodId } = req.body;
            const customer = await stripeService.createCustomer(
                email,
                paymentMethodId
            );
            res.status(STATUS_CODES.CREATED).json({
                success: true,
                message: 'Stripe customer created.',
                data: customer,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * POST /api/v1/payments/pay
     * Process a payment.
     */
    async processPayment(req, res, next) {
        try {
            const { amount, currency, customerId, paymentMethodId } = req.body;
            const paymentIntent = await stripeService.createPaymentIntent(
                amount,
                currency,
                customerId,
                paymentMethodId
            );
            res.status(STATUS_CODES.OK).json({
                success: true,
                message: 'Payment processed.',
                data: paymentIntent,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * POST /api/v1/payments/subscribe
     * Create a subscription.
     */
    async createSubscription(req, res, next) {
        try {
            const { customerId, priceId } = req.body;
            const subscription = await stripeService.createSubscription(
                customerId,
                priceId
            );
            res.status(STATUS_CODES.CREATED).json({
                success: true,
                message: 'Subscription created.',
                data: subscription,
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new PaymentController();
