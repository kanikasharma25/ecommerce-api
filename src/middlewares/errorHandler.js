// src/middlewares/errorHandler.js

const logger = require('../utils/logger');
const { STATUS_CODES } = require('../constants/statusCodes');

/**
 * Centralized error handling middleware.
 * Catches all errors thrown in route handlers and services.
 *
 * Must be registered LAST in the middleware chain (after all routes).
 */
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
    logger.error(err.message, { stack: err.stack });

    // Mongoose validation error
    if (err.name === 'ValidationError') {
        const messages = Object.values(err.errors).map((e) => e.message);
        return res.status(STATUS_CODES.BAD_REQUEST).json({
            success: false,
            message: 'Validation Error',
            errors: messages,
        });
    }

    // Mongoose duplicate key error
    if (err.code === 11000) {
        const field = Object.keys(err.keyValue)[0];
        return res.status(STATUS_CODES.CONFLICT).json({
            success: false,
            message: `Duplicate value for field: ${field}`,
        });
    }

    // Mongoose bad ObjectId
    if (err.name === 'CastError') {
        return res.status(STATUS_CODES.BAD_REQUEST).json({
            success: false,
            message: `Invalid ${err.path}: ${err.value}`,
        });
    }

    // JWT errors
    if (err.name === 'JsonWebTokenError') {
        return res.status(STATUS_CODES.UNAUTHORIZED).json({
            success: false,
            message: 'Invalid token.',
        });
    }

    if (err.name === 'TokenExpiredError') {
        return res.status(STATUS_CODES.UNAUTHORIZED).json({
            success: false,
            message: 'Token has expired.',
        });
    }

    // Default to 500 Internal Server Error
    const statusCode = err.statusCode || STATUS_CODES.INTERNAL_SERVER_ERROR;
    const message =
        process.env.NODE_ENV === 'production'
            ? 'Internal Server Error'
            : err.message;

    res.status(statusCode).json({
        success: false,
        message,
    });
};

module.exports = errorHandler;
