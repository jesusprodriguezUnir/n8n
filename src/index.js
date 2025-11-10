#!/usr/bin/env node

/**
 * N8N Custom Integration - Main Entry Point
 *
 * This file serves as the main entry point for the custom n8n integration.
 * It initializes the Express server, registers custom nodes, and sets up
 * all necessary middleware and routes.
 */

require('dotenv').config();
const express = require('express');
const winston = require('winston');
const path = require('path');

// Import utilities
const { setupLogging } = require('./utils/logging');
const { validateConfig } = require('./utils/validation');

// Import routes
const apiRoutes = require('./api/routes');

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 3000;

// Setup logging
const logger = setupLogging();

// Validate configuration on startup
try {
  validateConfig();
  logger.info('Configuration validation passed');
} catch (error) {
  logger.error('Configuration validation failed:', error.message);
  process.exit(1);
}

// Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.path}`, {
    ip: req.ip,
    userAgent: req.get('User-Agent')
  });
  next();
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    version: require('../package.json').version
  });
});

// API routes
app.use('/api', apiRoutes);

// Error handling middleware
app.use((error, req, res, next) => {
  logger.error('Unhandled error:', error);

  res.status(error.status || 500).json({
    error: {
      message: error.message || 'Internal server error',
      ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: {
      message: `Route ${req.method} ${req.path} not found`
    }
  });
});

// Graceful shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM received, shutting down gracefully');
  process.exit(0);
});

process.on('SIGINT', () => {
  logger.info('SIGINT received, shutting down gracefully');
  process.exit(0);
});

// Start server
app.listen(PORT, () => {
  logger.info(`N8N Custom Integration server running on port ${PORT}`);
  logger.info(`Health check available at http://localhost:${PORT}/health`);
});

module.exports = app;