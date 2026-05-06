// src/controllers/userController.js

const userService = require('../services/userService');
const authService = require('../services/authService');
const { STATUS_CODES } = require('../constants/statusCodes');

class UserController {
    /**
     * POST /api/v1/users/register
     * Register a new user.
     */
    async register(req, res, next) {
        try {
            const newUser = await userService.registerUser(req.body);
            res.status(STATUS_CODES.CREATED).json({
                success: true,
                message: 'User registered successfully.',
                data: newUser,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * POST /api/v1/users/login
     * Login a user and return a JWT.
     */
    async login(req, res, next) {
        try {
            const { email, password } = req.body;
            const { user, token } = await authService.loginUser(email, password);
            res.status(STATUS_CODES.OK).json({
                success: true,
                message: 'Login successful.',
                data: { user, token },
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * GET /api/v1/users/profile
     * Get the authenticated user's profile.
     */
    async getProfile(req, res, next) {
        try {
            const user = await userService.getUserById(req.user.id);
            res.status(STATUS_CODES.OK).json({
                success: true,
                data: user,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * PUT /api/v1/users/profile
     * Update the authenticated user's profile.
     */
    async updateProfile(req, res, next) {
        try {
            const updatedUser = await userService.updateUserProfile(
                req.user.id,
                req.body
            );
            res.status(STATUS_CODES.OK).json({
                success: true,
                message: 'Profile updated successfully.',
                data: updatedUser,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * POST /api/v1/users/reset-password
     * Reset the authenticated user's password.
     */
    async resetPassword(req, res, next) {
        try {
            const result = await authService.resetPassword(
                req.user.id,
                req.body.newPassword
            );
            res.status(STATUS_CODES.OK).json({
                success: true,
                message: result.message,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * GET /api/v1/users (Admin only)
     * List all users.
     */
    async listUsers(req, res, next) {
        try {
            const users = await userService.listAllUsers();
            res.status(STATUS_CODES.OK).json({
                success: true,
                data: users,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * DELETE /api/v1/users/:id (Admin only)
     * Delete a user by ID.
     */
    async deleteUser(req, res, next) {
        try {
            const result = await userService.deleteUser(req.params.id);
            res.status(STATUS_CODES.OK).json({
                success: true,
                message: result.message,
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new UserController();
