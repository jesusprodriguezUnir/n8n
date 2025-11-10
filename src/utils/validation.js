/**
 * Configuration validation utilities
 */

const Joi = require('joi');

/**
 * Schema for environment configuration validation
 */
const configSchema = Joi.object({
  NODE_ENV: Joi.string().valid('development', 'production', 'test').default('development'),
  PORT: Joi.number().integer().min(1).max(65535).default(3000),
  LOG_LEVEL: Joi.string().valid('error', 'warn', 'info', 'debug').default('info'),
  LOG_FILE: Joi.string().default('logs/app.log'),
  N8N_BASE_URL: Joi.string().uri().required(),
  N8N_API_KEY: Joi.string().min(1).required(),
  DATABASE_URL: Joi.string().optional(),
  SLACK_WEBHOOK_URL: Joi.string().uri().optional(),
  DISCORD_WEBHOOK_URL: Joi.string().uri().optional(),
}).unknown(true); // Allow unknown keys

/**
 * Validate environment configuration
 * @throws {Error} If configuration is invalid
 */
function validateConfig() {
  const { error } = configSchema.validate(process.env, { allowUnknown: true });

  if (error) {
    throw new Error(`Configuration validation failed: ${error.details.map(d => d.message).join(', ')}`);
  }
}

/**
 * Get validated configuration object
 * @returns {Object} Validated configuration
 */
function getValidatedConfig() {
  const { value } = configSchema.validate(process.env, { allowUnknown: true });
  return value;
}

module.exports = {
  validateConfig,
  getValidatedConfig,
  configSchema
};