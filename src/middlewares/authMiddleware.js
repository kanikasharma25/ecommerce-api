// src/middlewares/authMiddleware.js

const authService = require('../services/authService');
const { STATUS_CODES } = require('../constants/statusCodes');

/**
 * Middleware to authenticate requests using JWT.
 * Extracts the token from the Authorization header (Bearer <token>).
 * Attaches the decoded user info to req.user.
 */
const authenticate = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(STATUS_CODES.UNAUTHORIZED).json({
                success: false,
                message: 'Access denied. No token provided.',
            });
        }

        const token = authHeader.split(' ')[1];
        const decoded = authService.verifyToken(token);

        req.user = decoded; // { id, role }
        next();
    } catch (error) {
        return res.status(STATUS_CODES.UNAUTHORIZED).json({
            success: false,
            message: 'Invalid or expired token.',
        });
    }
};

/**
 * Middleware to authorize requests based on user roles.
 * Must be used after the authenticate middleware.
 *
 * @param  {...string} roles - Allowed roles (e.g., 'admin', 'user')
 * @returns {Function} Express middleware
 */
const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(STATUS_CODES.FORBIDDEN).json({
                success: false,
                message: 'You do not have permission to perform this action.',
            });
        }
        next();
    };
};

module.exports = { authenticate, authorize };
