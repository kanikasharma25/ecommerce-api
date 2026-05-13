// src/app.js

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const config = require('./config/config');
const routes = require('./routes');
const errorHandler = require('./middlewares/errorHandler');
const logger = require('./utils/logger');

const app = express();

// ──────────────────────────────────────────────
// Security Middlewares
// ──────────────────────────────────────────────

// Helmet — sets various HTTP security headers
app.use(helmet());

// CORS — restrict to allowed origin(s)
app.use(
    cors({
        origin: config.corsOrigin,
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
        allowedHeaders: ['Content-Type', 'Authorization'],
        credentials: true,
    })
);

// Rate Limiting — prevent abuse / DDoS
const limiter = rateLimit({
    windowMs: config.rateLimit.windowMs,
    max: config.rateLimit.max,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: 'Too many requests. Please try again later.',
    },
});
app.use(limiter);

// ──────────────────────────────────────────────
// Body Parsing
// ──────────────────────────────────────────────

// Parse JSON bodies (limit payload size to prevent DoS)
app.use(express.json({ limit: '10kb' }));

// Parse URL-encoded bodies
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// ──────────────────────────────────────────────
// Request Logging
// ──────────────────────────────────────────────

app.use((req, res, next) => {
    logger.info(`${req.method} ${req.originalUrl}`);
    next();
});

// ──────────────────────────────────────────────
// Health Check
// ──────────────────────────────────────────────

app.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Server is running.',
        environment: config.env,
        timestamp: new Date().toISOString(),
    });
});

// ──────────────────────────────────────────────
// API Routes
// ──────────────────────────────────────────────

const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');

// Swagger UI with CSP override to allow inline styles and scripts (helmet-friendly)
app.use(
    '/api-docs',
    (req, res, next) => {
        res.setHeader(
            'Content-Security-Policy',
            "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data:; connect-src 'self';"
        );
        next();
    },
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);

app.use('/api/v1', routes);

// ──────────────────────────────────────────────
// 404 Handler
// ──────────────────────────────────────────────

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Route ${req.originalUrl} not found.`,
    });
});

// ──────────────────────────────────────────────
// Centralized Error Handler (must be last)
// ──────────────────────────────────────────────

app.use(errorHandler);

module.exports = app;
