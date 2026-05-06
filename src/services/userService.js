// src/services/userService.js

const User = require('../models/User');
const bcrypt = require('bcrypt');
const { USER_ROLES } = require('../constants/roles');
const emailService = require('./emailService');

class UserService {
    /**
     * Register a new user.
     * @param {Object} userData - { name, email, password }
     * @returns {Object} The created user (password excluded via toJSON)
     */
    async registerUser(userData) {
        const { email, password, name } = userData;

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            throw new Error('User already exists with this email.');
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create the user
        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            role: USER_ROLES.USER,
        });

        await newUser.save();

        // Send a welcome email (non-blocking)
        emailService.sendWelcomeEmail(newUser.email).catch(() => {
            // Silently handle email failure — don't block registration
        });

        return newUser;
    }

    /**
     * Get a user by ID.
     * @param {string} userId
     * @returns {Object} The user document
     */
    async getUserById(userId) {
        const user = await User.findById(userId);
        if (!user) {
            throw new Error('User not found.');
        }
        return user;
    }

    /**
     * Update a user's profile.
     * @param {string} userId
     * @param {Object} updatedData - Fields to update
     * @returns {Object} The updated user document
     */
    async updateUserProfile(userId, updatedData) {
        const user = await User.findById(userId);
        if (!user) {
            throw new Error('User not found.');
        }

        // Only allow updating certain fields
        const allowedFields = ['name', 'email'];
        allowedFields.forEach((field) => {
            if (updatedData[field] !== undefined) {
                user[field] = updatedData[field];
            }
        });

        await user.save();
        return user;
    }

    /**
     * Delete a user by ID.
     * @param {string} userId
     * @returns {Object} Success message
     */
    async deleteUser(userId) {
        const user = await User.findById(userId);
        if (!user) {
            throw new Error('User not found.');
        }

        await user.deleteOne();
        return { message: 'User deleted successfully.' };
    }

    /**
     * List all users (admin only).
     * @returns {Array} List of user documents
     */
    async listAllUsers() {
        return await User.find({}).select('-password');
    }
}

module.exports = new UserService();
