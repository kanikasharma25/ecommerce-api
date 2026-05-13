// src/config/swagger.js

const swaggerJSDoc = require('swagger-jsdoc');
const config = require('./config');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'E-Commerce & Logs API',
            version: '1.0.0',
            description: 'Interactive API documentation for the E-Commerce platform including Log importing, exporting, and parsing management services.',
            contact: {
                name: 'API Support',
                email: 'support@ecommerce.com',
            },
        },
        servers: [
            {
                url: `http://localhost:${config.port}/api/v1`,
                description: 'Development Server',
            },
        ],
        components: {
            schemas: {
                LogImportResponse: {
                    type: 'object',
                    properties: {
                        success: { type: 'boolean', example: true },
                        data: {
                            type: 'object',
                            properties: {
                                message: { type: 'string', example: 'Import completed successfully.' },
                                totalInserted: { type: 'integer', example: 4 },
                                filePath: { type: 'string', example: 'D:\\ecommerce-api\\small_test.log' }
                            }
                        }
                    }
                },
                LogExportResponse: {
                    type: 'object',
                    properties: {
                        success: { type: 'boolean', example: true },
                        data: {
                            type: 'object',
                            properties: {
                                message: { type: 'string', example: 'Export completed successfully.' },
                                count: { type: 'integer', example: 1000000 },
                                filePath: { type: 'string', example: 'D:\\ecommerce-api\\logs.txt' }
                            }
                        }
                    }
                },
                LogCountFileResponse: {
                    type: 'object',
                    properties: {
                        success: { type: 'boolean', example: true },
                        data: {
                            type: 'object',
                            properties: {
                                totalErrors: { type: 'integer', example: 5 },
                                errorCounts: {
                                    type: 'array',
                                    items: {
                                        type: 'object',
                                        properties: {
                                            error: { type: 'string', example: 'Redis timeout' },
                                            count: { type: 'integer', example: 200167 }
                                        }
                                    }
                                },
                                filePath: { type: 'string', example: 'D:\\ecommerce-api\\logs.txt' }
                            }
                        }
                    }
                },
                LogCountDbResponse: {
                    type: 'object',
                    properties: {
                        success: { type: 'boolean', example: true },
                        count: { type: 'integer', example: 5 },
                        data: {
                            type: 'array',
                            items: {
                                type: 'object',
                                        properties: {
                                            error: { type: 'string', example: 'Redis timeout' },
                                            count: { type: 'integer', example: 200167 }
                                        }
                            }
                        }
                    }
                },
                ErrorResponse: {
                    type: 'object',
                    properties: {
                        success: { type: 'boolean', example: false },
                        message: { type: 'string', example: 'Log file not found.' }
                    }
                }
            }
        }
    },
    apis: ['./src/routes/*.js', './src/routes/**/*.js'], // Paths to files with swagger documentation
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;
