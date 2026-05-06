// src/services/authService.js

const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const User = require('../models/User');
const config = require('../config/config');

class AuthService {
    /**
     * Login a user with email and password.
     * @param {string} email
     * @param {string} password
     * @returns {Object} { user, token }
     */
    async loginUser(email, password) {
        const user = await User.findOne({ email });
        if (!user) {
            throw new Error('User not found.');
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) {
            throw new Error('Invalid credentials.');
        }

        const token = jwt.sign(
            { id: user._id, role: user.role },
            config.jwt.secret,
            { expiresIn: config.jwt.expiresIn }
        );

        return { user, token };
    }

    /**
     * Verify a JWT token.
     * @param {string} token
     * @returns {Object} Decoded token payload
     */
    verifyToken(token) {
        try {
            return jwt.verify(token, config.jwt.secret);
        } catch (err) {
            throw new Error('Invalid or expired token.');
        }
    }

    /**
     * Reset a user's password.
     * @param {string} userId
     * @param {string} newPassword
     * @returns {Object} Success message
     */
    async resetPassword(userId, newPassword) {
        const user = await User.findById(userId);
        if (!user) {
            throw new Error('User not found.');
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedPassword;
        await user.save();

        return { message: 'Password updated successfully.' };
    }
}

module.exports = new AuthService();
