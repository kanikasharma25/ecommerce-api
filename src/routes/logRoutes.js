// src/routes/logRoutes.js

const express = require('express');
const logController = require('../controllers/logController');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Logs
 *   description: Log management and analysis APIs (Import, Export, Parsing)
 */

/**
 * @swagger
 * /logs/import:
 *   post:
 *     summary: Import logs from a file into the database
 *     tags: [Logs]
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               filePath:
 *                 type: string
 *                 description: Path to the log file (relative or absolute)
 *                 default: "./large-app.log"
 *               batchSize:
 *                 type: integer
 *                 description: Bulk batch size for MongoDB inserts
 *                 default: 5000
 *     responses:
 *       200:
 *         description: Logs imported successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/LogImportResponse'
 *       404:
 *         description: Log file not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post('/import', logController.importLogs);

/**
 * @swagger
 * /logs/export:
 *   post:
 *     summary: Export logs from the database to a flat text file
 *     tags: [Logs]
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               filePath:
 *                 type: string
 *                 description: Destination path to save the text file
 *                 default: "./logs.txt"
 *     responses:
 *       200:
 *         description: Logs exported successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/LogExportResponse'
 */
router.post('/export', logController.exportLogs);

/**
 * @swagger
 * /logs/count-file:
 *   get:
 *     summary: Count occurrences of ERROR logs inside a text file
 *     tags: [Logs]
 *     parameters:
 *       - in: query
 *         name: filePath
 *         schema:
 *           type: string
 *         required: false
 *         description: Path to the flat text log file
 *         default: "./logs.txt"
 *     responses:
 *       200:
 *         description: Log file successfully parsed and errors grouped/counted
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/LogCountFileResponse'
 *       404:
 *         description: Log file not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get('/count-file', logController.countErrorsFromFile);

/**
 * @swagger
 * /logs/count-db:
 *   get:
 *     summary: Aggregate and count occurrences of ERROR messages in the database
 *     tags: [Logs]
 *     responses:
 *       200:
 *         description: Successfully fetched aggregated error counts from DB
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/LogCountDbResponse'
 */
router.get('/count-db', logController.countErrorsFromDb);

module.exports = router;
