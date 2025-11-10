@echo off
echo === Probando N8N Custom Integration ===
echo.

echo 1. Health Check:
curl -s http://localhost:3001/health | jq . 2>nul || curl -s http://localhost:3001/health
echo.

echo 2. API Status:
curl -s http://localhost:3001/api/status | jq . 2>nul || curl -s http://localhost:3001/api/status
echo.

echo 3. Lista de Integraciones:
curl -s http://localhost:3001/api/integrations | jq . 2>nul || curl -s http://localhost:3001/api/integrations
echo.

echo 4. Probando Webhook (POST):
curl -s -X POST http://localhost:3001/api/webhook -H "Content-Type: application/json" -d "{\"test\":\"data\",\"message\":\"Hello from webhook\"}" | jq . 2>nul || curl -s -X POST http://localhost:3001/api/webhook -H "Content-Type: application/json" -d "{\"test\":\"data\",\"message\":\"Hello from webhook\"}"
echo.

echo === Fin de las pruebas ===