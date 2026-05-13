// src/controllers/logController.js

const logService = require('../services/logService');
const { STATUS_CODES } = require('../constants/statusCodes');

class LogController {
    /**
     * POST /api/v1/logs/import
     * Import logs from a specified file into the database.
     */
    async importLogs(req, res, next) {
        try {
            const { filePath, batchSize } = req.body;
            const result = await logService.importLogsFromFile(filePath, batchSize);
            res.status(STATUS_CODES.OK).json({
                success: true,
                data: result,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * POST /api/v1/logs/export
     * Export all logs from the database to a text file.
     */
    async exportLogs(req, res, next) {
        try {
            const { filePath } = req.body || req.query;
            const result = await logService.exportLogsToFile(filePath);
            res.status(STATUS_CODES.OK).json({
                success: true,
                data: result,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * GET /api/v1/logs/count-file
     * Count occurrences of ERROR logs in a text file.
     */
    async countErrorsFromFile(req, res, next) {
        try {
            const { filePath } = req.query;
            const result = await logService.countErrorsFromFile(filePath);
            res.status(STATUS_CODES.OK).json({
                success: true,
                data: result,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * GET /api/v1/logs/count-db
     * Count occurrences of ERROR logs in the database via aggregation.
     */
    async countErrorsFromDb(req, res, next) {
        try {
            const result = await logService.countErrorsFromDb();
            res.status(STATUS_CODES.OK).json({
                success: true,
                count: result.length,
                data: result,
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new LogController();
