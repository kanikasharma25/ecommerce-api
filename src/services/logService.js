// src/services/logService.js

const fs = require('fs');
const path = require('path');
const readline = require('readline');
const LogTable = require('../models/log');

class LogService {
    /**
     * Import logs from a file into MongoDB in batches.
     * @param {string} filePath - Path to the log file (relative or absolute)
     * @param {number} batchSize - Number of documents to insert at once
     * @returns {Promise<Object>} Success metadata
     */
    async importLogsFromFile(filePath = './large-app.log', batchSize = 5000) {
        const resolvedPath = path.resolve(filePath);
        if (!fs.existsSync(resolvedPath)) {
            const error = new Error(`Log file not found at path: ${filePath}`);
            error.statusCode = 404;
            throw error;
        }

        const stream = fs.createReadStream(resolvedPath);
        const rl = readline.createInterface({
            input: stream,
            crlfDelay: Infinity,
        });

        let batch = [];
        let totalInserted = 0;

        for await (const line of rl) {
            // Match the standard format: timeStamp LEVEL: message
            const match = line.match(/^(.*?)\s(ERROR|INFO|WARN):\s(.*)$/);
            if (!match) continue;

            const [, timeStampStr, level, message] = match;
            // Parse timestamp
            const timeStamp = new Date(timeStampStr);

            batch.push({
                timeStamp: isNaN(timeStamp.getTime()) ? new Date() : timeStamp,
                level,
                message,
            });

            if (batch.length >= batchSize) {
                await LogTable.insertMany(batch);
                totalInserted += batch.length;
                batch = [];
            }
        }

        if (batch.length > 0) {
            await LogTable.insertMany(batch);
            totalInserted += batch.length;
        }

        return {
            message: 'Import completed successfully.',
            totalInserted,
            filePath: resolvedPath,
        };
    }

    /**
     * Export all logs from MongoDB to a flat text file.
     * @param {string} filePath - Path to save the exported text file
     * @returns {Promise<Object>} Success metadata
     */
    async exportLogsToFile(
        filePath = "./logs.txt"
    ) {

        const resolvedPath =
            path.resolve(filePath);

        const parentDir =
            path.dirname(resolvedPath);

        if (!fs.existsSync(parentDir)) {

            fs.mkdirSync(parentDir, {
                recursive: true
            });
        }

        const fileStream =
            fs.createWriteStream(resolvedPath);

        const cursor = LogTable
            .find()
            .select("timeStamp level message")
            .lean()
            .cursor();

        const BATCH_SIZE = 1000;

        let buffer = [];

        let count = 0;

        for await (const logdata of cursor) {

            const line =
                `${logdata.timeStamp.toISOString()} ${logdata.level}: ${logdata.message}\n`;

            buffer.push(line);

            count++;

            // batch write
            if (buffer.length >= BATCH_SIZE) {

                const chunk =
                    buffer.join("");

                const canWrite =
                    fileStream.write(chunk);

                buffer = [];

                // backpressure
                if (!canWrite) {

                    await new Promise((resolve) =>
                        fileStream.once(
                            "drain",
                            resolve
                        )
                    );
                }

                // yield event loop
                await new Promise((resolve) =>
                    setImmediate(resolve)
                );
            }
        }

        // remaining data
        if (buffer.length) {

            fileStream.write(
                buffer.join("")
            );
        }

        fileStream.end();

        return {
            message:
                "Export completed successfully",

            count,

            filePath: resolvedPath,
        };
    }

    /**
     * Read a log file and count occurrences of ERROR logs.
     * @param {string} filePath - Path to the text log file
     * @returns {Promise<Object>} Error counts sorted descending
     */
    async countErrorsFromFile(filePath = './logs.txt') {
        const resolvedPath = path.resolve(filePath);
        if (!fs.existsSync(resolvedPath)) {
            const error = new Error(`Log file not found at path: ${filePath}`);
            error.statusCode = 404;
            throw error;
        }

        const stream = fs.createReadStream(resolvedPath);
        const rl = readline.createInterface({
            input: stream,
            crlfDelay: Infinity,
        });

        const errorCounts = new Map();

        for await (const line of rl) {
            const match = line.match(/ERROR:\s(.+)/);
            if (match) {
                const errorMessage = match[1].trim();
                errorCounts.set(errorMessage, (errorCounts.get(errorMessage) || 0) + 1);
            }
        }

        const sortedErrors = [...errorCounts.entries()]
            .sort((a, b) => b[1] - a[1])
            .map(([error, count]) => ({ error, count }));

        return {
            totalErrors: sortedErrors.length,
            errorCounts: sortedErrors,
            filePath: resolvedPath,
        };
    }

    /**
     * Count error occurrences in DB directly via aggregation.
     * @returns {Promise<Array>} Aggregated error counts sorted descending
     */
    async countErrorsFromDb() {
        const result = await LogTable.aggregate([
            {
                $match: {
                    level: 'ERROR',
                },
            },
            {
                $group: {
                    _id: '$message',
                    count: { $sum: 1 },
                },
            },
            {
                $project: {
                    _id: 0,
                    error: '$_id',
                    count: 1,
                },
            },
            {
                $sort: {
                    count: -1,
                },
            },
        ]);

        return result;
    }
}

module.exports = new LogService();
