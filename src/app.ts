import express from 'express';
import { PORT, NODE_ENV } from './config/env.config';
import routes from './routes';
import { errorHandler } from './middlewares/error.middleware';

// Crear la aplicación Express
const app = express();

// ═══════════════════════════════════════════════════════════════
// MIDDLEWARES GLOBALES
// ═══════════════════════════════════════════════════════════════

// Parsea JSON en el body de las peticiones (req.body)
app.use(express.json());

// Parsea datos de formularios URL-encoded
app.use(express.urlencoded({ extended: true }));

// ═══════════════════════════════════════════════════════════════
// RUTAS
// ═══════════════════════════════════════════════════════════════

// Health check - para verificar que el servidor está vivo
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Todas las rutas de la API bajo /api
app.use('/api', routes);

// ═══════════════════════════════════════════════════════════════
// MANEJO DE ERRORES
// ═══════════════════════════════════════════════════════════════

// Middleware de errores (debe ir al final)
app.use(errorHandler);

// ═══════════════════════════════════════════════════════════════
// INICIAR SERVIDOR
// ═══════════════════════════════════════════════════════════════

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📍 Environment: ${NODE_ENV}`);
});

export default app;
