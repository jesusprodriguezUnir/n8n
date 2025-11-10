# N8N Custom Integration - AI Assistant Guidelines

## Project Overview
This is a custom integration project for n8n workflow automation platform. The codebase provides additional nodes, utilities, and API integrations that extend n8n's capabilities.

## Architecture Patterns

### Integration Structure
- **Custom Nodes**: Located in `src/integrations/`, each node extends n8n's base node classes
- **API Layer**: REST endpoints in `src/api/` handle external service communication
- **Utilities**: Shared functions in `src/utils/` for common operations like logging, validation, and error handling

### Key Files
- `src/index.js`: Main entry point that registers all custom nodes and starts the API server
- `src/integrations/webhook-node/`: Example webhook integration with payload validation
- `src/api/routes.js`: Express routes for external API communication

## Development Workflow

### Local Development
```bash
npm run dev          # Start with nodemon for auto-reload
npm test            # Run Jest test suite
npm run lint        # ESLint code quality checks
```

### Testing Strategy
- Unit tests for individual functions in `test/unit/`
- Integration tests for API endpoints in `test/integration/`
- Mock external services using `nock` library
- Test coverage minimum: 80%

### Code Style
- **ES6+ features**: Use async/await, destructuring, arrow functions
- **Error handling**: Always wrap async operations in try/catch blocks
- **Logging**: Use Winston logger with structured JSON output
- **Validation**: Use Joi schemas for input validation

## N8N-Specific Patterns

### Node Development
```javascript
// Example custom node structure
class CustomWebhookNode extends WebhookNode {
  async webhook() {
    const body = this.getBodyData();
    const validatedData = await validateWebhookPayload(body);
    return { json: { success: true, data: validatedData } };
  }
}
```

### Workflow Integration
- Nodes should handle both manual execution and webhook triggers
- Implement proper error responses for workflow failure handling
- Use n8n's built-in retry mechanisms for external API calls

### Configuration Management
- Environment variables for sensitive data (API keys, URLs)
- Configuration validation on startup
- Graceful degradation when optional services are unavailable

## Common Pitfalls

### Avoid
- Hardcoded credentials or URLs
- Synchronous operations in webhook handlers
- Large payloads without streaming
- Missing input validation on public endpoints

### Best Practices
- Always implement health check endpoints (`/health`)
- Use correlation IDs for request tracing
- Implement rate limiting on public APIs
- Document all environment variables in README

## Testing Guidelines

### Unit Tests
```javascript
describe('CustomWebhookNode', () => {
  it('should validate webhook payload', async () => {
    const node = new CustomWebhookNode();
    const result = await node.webhook();
    expect(result.json.success).toBe(true);
  });
});
```

### Integration Tests
- Test complete workflows end-to-end
- Mock external dependencies
- Verify error handling scenarios

## Deployment Considerations

### Environment Setup
- Node.js 16+ required
- PM2 for production process management
- Nginx reverse proxy recommended
- SSL termination at load balancer

### Monitoring
- Application logs to stdout/stderr
- Health checks for load balancer
- Metrics collection with Prometheus
- Alert on webhook failure rates > 5%

## Security Requirements

- Input sanitization on all endpoints
- Rate limiting implementation
- CORS configuration for webhooks
- API key authentication for sensitive operations
- Regular dependency updates for security patches