# N8N Custom Integration

Una colección de integraciones personalizadas y utilidades para n8n, la plataforma de automatización de workflows de código abierto.

## 🚀 Características

- **Integraciones personalizadas**: Conecta servicios no soportados nativamente por n8n
- **Utilidades de workflow**: Herramientas para optimizar y monitorear workflows
- **APIs REST**: Endpoints para integración con sistemas externos
- **Logging avanzado**: Seguimiento detallado de operaciones y errores
- **Tests automatizados**: Cobertura completa con Jest

## 📋 Prerrequisitos

- Node.js >= 16.0.0
- npm o yarn
- Instancia de n8n corriendo (opcional para desarrollo local)

## 🛠️ Instalación

```bash
# Clonar el repositorio
git clone https://github.com/yourusername/n8n-custom-integration.git
cd n8n-custom-integration

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tus configuraciones
```

## ⚙️ Configuración

Crear un archivo `.env` en la raíz del proyecto:

```env
# Configuración de n8n
N8N_BASE_URL=http://localhost:5678
N8N_API_KEY=your_api_key_here

# Configuración de logging
LOG_LEVEL=info
LOG_FILE=logs/app.log

# Puerto del servidor
PORT=3000
```

## 🚀 Uso

### Desarrollo

```bash
# Ejecutar en modo desarrollo con recarga automática
npm run dev

# Ejecutar tests
npm test

# Ejecutar linter
npm run lint
```

### Producción

```bash
# Construir y ejecutar
npm run build
npm start
```

## 📁 Estructura del Proyecto

```
n8n-custom-integration/
├── src/
│   ├── integrations/     # Integraciones personalizadas
│   ├── utils/           # Utilidades compartidas
│   ├── api/             # Endpoints REST
│   └── index.js         # Punto de entrada
├── test/                # Tests
├── docs/                # Documentación
├── .github/             # Configuración de GitHub
├── package.json
├── README.md
└── .env.example
```

## 🔧 Integraciones Disponibles

### Webhooks Personalizados
- Recepción de datos desde servicios externos
- Validación y transformación de payloads
- Integración con workflows de n8n

### APIs de Terceros
- Conexión con servicios como Slack, Discord, etc.
- Manejo de rate limiting
- Retry automático en caso de fallos

### Utilidades de Workflow
- Monitoreo de ejecución de workflows
- Alertas y notificaciones
- Métricas de rendimiento

## 🧪 Testing

```bash
# Ejecutar todos los tests
npm test

# Ejecutar tests con cobertura
npm run test:coverage

# Ejecutar tests en modo watch
npm run test:watch
```

## 📚 API Documentation

La documentación completa de la API está disponible en `/docs` después de ejecutar:

```bash
npm run docs
```

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## 🙏 Agradecimientos

- [n8n](https://n8n.io/) - La plataforma de automatización que hace posible este proyecto
- Comunidad de código abierto por las contribuciones y soporte

## 📞 Soporte

Si tienes preguntas o necesitas ayuda:

- Abre un issue en GitHub
- Revisa la documentación en `/docs`
- Contacta al maintainer

---

⭐ Si este proyecto te resulta útil, ¡dale una estrella en GitHub!