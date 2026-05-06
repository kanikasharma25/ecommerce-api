// src/utils/logger.js

const { createLogger, format, transports } = require('winston');
const path = require('path');

const logger = createLogger({
    level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
    format: format.combine(
        format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        format.errors({ stack: true }),
        format.splat(),
        format.json()
    ),
    defaultMeta: { service: 'ecommerce-api' },
    transports: [
        // Write all logs with level 'error' and below to error.log
        new transports.File({
            filename: path.join('logs', 'error.log'),
            level: 'error',
        }),
        // Write all logs to combined.log
        new transports.File({
            filename: path.join('logs', 'combined.log'),
        }),
    ],
});

// In non-production environments, also log to the console
if (process.env.NODE_ENV !== 'production') {
    logger.add(
        new transports.Console({
            format: format.combine(
                format.colorize(),
                format.printf(({ timestamp, level, message, stack }) => {
                    return `${timestamp} [${level}]: ${stack || message}`;
                })
            ),
        })
    );
}

module.exports = logger;
