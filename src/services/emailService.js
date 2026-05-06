// src/services/emailService.js

const nodemailer = require('nodemailer');
const config = require('../config/config');
const logger = require('../utils/logger');

class EmailService {
    constructor() {
        this.transporter = nodemailer.createTransport({
            service: 'Gmail',
            auth: {
                user: config.email.user,
                pass: config.email.password,
            },
        });
    }

    /**
     * Send a generic email.
     * @param {string} to - Recipient email
     * @param {string} subject - Email subject
     * @param {string} text - Email body (plain text)
     */
    async sendMail(to, subject, text) {
        const mailOptions = {
            from: config.email.from,
            to,
            subject,
            text,
        };

        await this.transporter.sendMail(mailOptions);
        logger.info(`Email sent to ${to}`);
    }

    /**
     * Send a welcome email to a newly registered user.
     * @param {string} to - Recipient email
     */
    async sendWelcomeEmail(to) {
        const mailOptions = {
            from: config.email.from,
            to,
            subject: 'Welcome to Our E-Commerce Platform!',
            text: 'Thank you for registering. We are glad to have you on board! Start exploring our products today.',
        };

        await this.transporter.sendMail(mailOptions);
    }

    /**
     * Send a password reset email.
     * @param {string} to - Recipient email
     * @param {string} resetLink - Password reset URL
     */
    async sendPasswordResetEmail(to, resetLink) {
        const mailOptions = {
            from: config.email.from,
            to,
            subject: 'Password Reset Request',
            text: `You requested a password reset. Please use the following link to reset your password:\n\n${resetLink}\n\nIf you did not request this, please ignore this email.`,
        };

        await this.transporter.sendMail(mailOptions);
    }
}

module.exports = new EmailService();
