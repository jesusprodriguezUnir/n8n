/**
 * API Routes for n8n custom integration
 */

const express = require('express');
const router = express.Router();
const { createChildLogger } = require('../utils/logging');

// Create logger for API routes
const logger = createChildLogger({ component: 'api' });

// GET /api/status - API status endpoint
router.get('/status', (req, res) => {
  logger.info('Status endpoint called');

  res.json({
    status: 'ok',
    service: 'n8n-custom-integration',
    timestamp: new Date().toISOString(),
    version: require('../../package.json').version
  });
});

// POST /api/webhook - Generic webhook endpoint
router.post('/webhook', async (req, res) => {
  try {
    const { body, headers } = req;

    logger.info('Webhook received', {
      contentType: headers['content-type'],
      userAgent: headers['user-agent'],
      bodySize: JSON.stringify(body).length
    });

    // Basic validation
    if (!body) {
      return res.status(400).json({
        error: 'Missing request body'
      });
    }

    // Process webhook (placeholder - extend as needed)
    const result = {
      received: true,
      timestamp: new Date().toISOString(),
      data: body
    };

    res.json(result);

  } catch (error) {
    logger.error('Webhook processing error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
});

// GET /api/integrations - List available integrations
router.get('/integrations', (req, res) => {
  logger.info('Integrations list requested');

  // Placeholder - will be populated with actual integrations
  const integrations = [
    {
      id: 'webhook',
      name: 'Generic Webhook',
      description: 'Receive and process webhook payloads',
      status: 'active'
    }
  ];

  res.json({
    integrations,
    count: integrations.length
  });
});

module.exports = router;