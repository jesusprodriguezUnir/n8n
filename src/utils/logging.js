/**
 * Logging utilities for the n8n custom integration
 */

const winston = require('winston');
const path = require('path');

/**
 * Setup Winston logger with console and file transports
 * @returns {winston.Logger} Configured logger instance
 */
function setupLogging() {
  const logLevel = process.env.LOG_LEVEL || 'info';
  const logFile = process.env.LOG_FILE || 'logs/app.log';

  const logger = winston.createLogger({
    level: logLevel,
    format: winston.format.combine(
      winston.format.timestamp(),
      winston.format.errors({ stack: true }),
      winston.format.json()
    ),
    defaultMeta: { service: 'n8n-custom-integration' },
    transports: [
      // Console transport for development
      new winston.transports.Console({
        format: winston.format.combine(
          winston.format.colorize(),
          winston.format.simple()
        )
      }),

      // File transport for production
      new winston.transports.File({
        filename: path.resolve(logFile),
        maxsize: 5242880, // 5MB
        maxFiles: 5,
      })
    ]
  });

  return logger;
}

/**
 * Create a child logger with additional context
 * @param {Object} context - Additional context to include in logs
 * @returns {winston.Logger} Child logger instance
 */
function createChildLogger(context) {
  const logger = setupLogging();
  return logger.child(context);
}

module.exports = {
  setupLogging,
  createChildLogger
};