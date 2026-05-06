// src/server.js

const app = require('./app');
const config = require('./config/config');
const connectDB = require('./config/database');
const logger = require('./utils/logger');

const startServer = async () => {
    try {
        // Connect to MongoDB
        await connectDB();

        // Start listening
        app.listen(config.port, () => {
            logger.info(
                `🚀 Server running in ${config.env} mode on port ${config.port}`
            );
            logger.info(`   Health check: http://localhost:${config.port}/health`);
            logger.info(
                `   API base URL: http://localhost:${config.port}/api/v1`
            );
        });
    } catch (error) {
        logger.error(`Failed to start server: ${error.message}`);
        process.exit(1);
    }
};

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason) => {
    logger.error(`Unhandled Rejection: ${reason}`);
    process.exit(1);
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
    logger.error(`Uncaught Exception: ${error.message}`);
    process.exit(1);
});

startServer();
