// src/middlewares/validate.js

const { STATUS_CODES } = require('../constants/statusCodes');

/**
 * Generic Joi validation middleware factory.
 * Validates req.body against the provided Joi schema.
 *
 * @param {Object} schema - A Joi validation schema
 * @returns {Function} Express middleware
 *
 * Usage:
 *   router.post('/register', validate(registerValidation), controller.register);
 */
const validate = (schema) => {
    return (req, res, next) => {
        const { error, value } = schema.validate(req.body, {
            abortEarly: false,    // Report all errors, not just the first
            stripUnknown: true,   // Remove unknown fields
        });

        if (error) {
            const errors = error.details.map((detail) => detail.message);
            return res.status(STATUS_CODES.BAD_REQUEST).json({
                success: false,
                message: 'Validation Error',
                errors,
            });
        }

        // Replace req.body with validated & sanitized value
        req.body = value;
        next();
    };
};

module.exports = validate;
