/**
 * Custom Webhook Node for n8n
 *
 * This is an example of a custom n8n node that handles webhook payloads
 * with validation and transformation capabilities.
 */

const { WebhookNode } = require('n8n-workflow');
const Joi = require('joi');

class CustomWebhookNode extends WebhookNode {

  constructor() {
    super();
    this.description = {
      displayName: 'Custom Webhook',
      name: 'customWebhook',
      icon: 'file:webhook.svg',
      group: ['trigger'],
      version: 1,
      description: 'Receive webhook payloads with custom validation and transformation',
      defaults: {
        name: 'Custom Webhook',
        color: '#772244',
      },
      inputs: [],
      outputs: ['main'],
      credentials: [],
      webhooks: [{
        name: 'default',
        httpMethod: 'POST',
        responseMode: 'onReceived',
        path: 'webhook',
      }],
      properties: [
        {
          displayName: 'HTTP Method',
          name: 'httpMethod',
          type: 'options',
          options: [
            { name: 'POST', value: 'POST' },
            { name: 'PUT', value: 'PUT' },
            { name: 'PATCH', value: 'PATCH' },
          ],
          default: 'POST',
          required: true,
        },
        {
          displayName: 'Response Mode',
          name: 'responseMode',
          type: 'options',
          options: [
            { name: 'On Received', value: 'onReceived' },
            { name: 'Last Node', value: 'lastNode' },
          ],
          default: 'onReceived',
          required: true,
        },
        {
          displayName: 'Validation Schema',
          name: 'validationSchema',
          type: 'json',
          default: '{}',
          description: 'JSON schema for payload validation (optional)',
        },
        {
          displayName: 'Transform Data',
          name: 'transformData',
          type: 'boolean',
          default: false,
          description: 'Whether to transform the incoming data',
        },
      ],
    };
  }

  /**
   * Execute the webhook logic
   */
  async webhook() {
    try {
      const body = this.getBodyData();
      const headers = this.getHeaderData();

      // Validate payload if schema is provided
      const validationSchema = this.getNodeParameter('validationSchema', '{}');
      if (validationSchema && validationSchema !== '{}') {
        const schema = Joi.object(JSON.parse(validationSchema));
        const { error } = schema.validate(body);
        if (error) {
          throw new Error(`Validation failed: ${error.details.map(d => d.message).join(', ')}`);
        }
      }

      // Transform data if enabled
      let processedData = body;
      if (this.getNodeParameter('transformData', false)) {
        processedData = this.transformPayload(body);
      }

      // Return processed data
      return {
        json: {
          success: true,
          data: processedData,
          metadata: {
            receivedAt: new Date().toISOString(),
            source: headers['user-agent'] || 'unknown',
            contentType: headers['content-type'] || 'unknown'
          }
        }
      };

    } catch (error) {
      // Return error response
      return {
        json: {
          success: false,
          error: error.message,
          timestamp: new Date().toISOString()
        }
      };
    }
  }

  /**
   * Transform incoming payload data
   * @param {Object} payload - Raw payload data
   * @returns {Object} Transformed data
   */
  transformPayload(payload) {
    // Example transformation - flatten nested objects
    const transformed = {};

    const flatten = (obj, prefix = '') => {
      for (const key in obj) {
        if (typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
          flatten(obj[key], `${prefix}${key}.`);
        } else {
          transformed[`${prefix}${key}`] = obj[key];
        }
      }
    };

    flatten(payload);
    return transformed;
  }
}

module.exports = CustomWebhookNode;