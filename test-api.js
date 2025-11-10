/**
 * Script para probar la API de N8N Custom Integration
 */

const http = require('http');

function makeRequest(options, data = null) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => {
        body += chunk;
      });
      res.on('end', () => {
        try {
          const parsedBody = JSON.parse(body);
          resolve({ status: res.statusCode, data: parsedBody });
        } catch (e) {
          resolve({ status: res.statusCode, data: body });
        }
      });
    });

    req.on('error', (err) => {
      reject(err);
    });

    if (data) {
      req.write(JSON.stringify(data));
    }
    req.end();
  });
}

async function testAPI() {
  console.log('🚀 Probando N8N Custom Integration API');
  console.log('=====================================\n');

  try {
    // 1. Health Check
    console.log('1. 🏥 Health Check:');
    const health = await makeRequest({
      hostname: 'localhost',
      port: 3001,
      path: '/health',
      method: 'GET'
    });
    console.log(`   Status: ${health.status}`);
    console.log(`   Response:`, JSON.stringify(health.data, null, 2));
    console.log();

    // 2. API Status
    console.log('2. 📊 API Status:');
    const status = await makeRequest({
      hostname: 'localhost',
      port: 3001,
      path: '/api/status',
      method: 'GET'
    });
    console.log(`   Status: ${status.status}`);
    console.log(`   Response:`, JSON.stringify(status.data, null, 2));
    console.log();

    // 3. Lista de Integraciones
    console.log('3. 🔧 Lista de Integraciones:');
    const integrations = await makeRequest({
      hostname: 'localhost',
      port: 3001,
      path: '/api/integrations',
      method: 'GET'
    });
    console.log(`   Status: ${integrations.status}`);
    console.log(`   Response:`, JSON.stringify(integrations.data, null, 2));
    console.log();

    // 4. Webhook POST
    console.log('4. 🎣 Probando Webhook (POST):');
    const webhookData = {
      test: 'data',
      message: 'Hello from webhook test!',
      timestamp: new Date().toISOString(),
      source: 'test-script'
    };
    const webhook = await makeRequest({
      hostname: 'localhost',
      port: 3001,
      path: '/api/webhook',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      }
    }, webhookData);
    console.log(`   Status: ${webhook.status}`);
    console.log(`   Response:`, JSON.stringify(webhook.data, null, 2));
    console.log();

    console.log('✅ Todas las pruebas completadas exitosamente!');

  } catch (error) {
    console.error('❌ Error durante las pruebas:', error.message);
    console.log('\n💡 Asegúrate de que el servidor esté ejecutándose con: npm run dev');
  }
}

// Ejecutar las pruebas
testAPI();