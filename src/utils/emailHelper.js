// src/utils/emailHelper.js

const emailService = require('../services/emailService');
const logger = require('./logger');

/**
 * Send an email and log the result.
 * This is a thin wrapper over emailService for convenience.
 *
 * @param {string} to - Recipient email address
 * @param {string} subject - Email subject
 * @param {string} text - Email body (plain text)
 */
const sendEmail = async (to, subject, text) => {
    try {
        await emailService.sendMail(to, subject, text);
        logger.info(`Email sent to to ${to} — Subject: "${subject}"`);
    } catch (error) {
        logger.error(`Failed to send email to ${to}: ${error.message}`);
        throw error;
    }
};

module.exports = { sendEmail };
