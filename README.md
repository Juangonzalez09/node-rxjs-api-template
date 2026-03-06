# 🚀 Node + RxJS + TypeScript API Template

Template profesional para iniciar rápidamente proyectos de APIs REST con Node.js, TypeScript y programación reactiva con RxJS.

## ¿Por qué usar este template?

- ✅ **Arquitectura por capas** - Código organizado y mantenible
- ✅ **TypeScript** - Tipado estático para menos bugs
- ✅ **RxJS** - Programación reactiva para operaciones asíncronas
- ✅ **Configuración lista** - ESLint, Prettier, variables de entorno
- ✅ **Endpoint de ejemplo** - CRUD de tareas funcionando

## 🏗️ Arquitectura

### Flujo de una petición HTTP

```
[Cliente/Postman]
       │
       ▼
   ┌───────────────────────────────────────────────────┐
   │  app.ts (Express recibe la petición)              │
   │    └── routes/index.ts (busca qué ruta coincide)  │
   │          └── routes/task.routes.ts (coincide!)    │
   │                └── controllers/task.controller.ts │
   │                      └── services/task.service.ts │
   │                            └── repositories/task.repository.ts (datos)
   │                                    │
   │                                    ▼
   │                              [Respuesta sube de vuelta]
   └───────────────────────────────────────────────────┘
       │
       ▼
[Cliente recibe JSON]
```

### Estructura de carpetas

```
src/
├── app.ts              # Punto de entrada - configura y arranca Express
├── config/             # Configuraciones y variables de entorno
├── controllers/        # Reciben HTTP requests, validan, llaman services
├── services/           # Lógica de negocio (aquí va RxJS)
├── repositories/       # Acceso a datos (DB, APIs externas)
├── routes/             # Definición de endpoints (URLs)
├── models/             # Interfaces y tipos de datos
├── middlewares/        # Funciones que procesan requests (auth, errores)
└── utils/              # Funciones auxiliares reutilizables
```

### ¿Por qué esta separación?

| Capa | Responsabilidad | Analogía |
|------|-----------------|----------|
| **Controller** | Recibir petición, validar entrada, responder | Mesero del restaurante |
| **Service** | Lógica de negocio, reglas, transformaciones | Chef que cocina |
| **Repository** | Obtener/guardar datos | Despensa con ingredientes |

**Beneficio:** Si cambias de base de datos (MySQL → MongoDB), solo modificas el Repository. El resto del código no cambia.

## 🚀 Inicio rápido

### 1. Clonar e instalar

```bash
git clone <tu-repo>
cd node-rxjs-api-template
npm install
```

### 2. Configurar variables de entorno

```bash
cp .env.example .env
# Edita .env con tus valores
```

### 3. Ejecutar en desarrollo

```bash
npm run dev
```

### 4. Probar el endpoint

```bash
# Obtener todas las tareas
curl http://localhost:3000/api/tasks

# Crear una tarea
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Mi primera tarea"}'

# Obtener una tarea por ID
curl http://localhost:3000/api/tasks/1

# Actualizar una tarea
curl -X PUT http://localhost:3000/api/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"title": "Tarea actualizada", "completed": true}'

# Eliminar una tarea
curl -X DELETE http://localhost:3000/api/tasks/1
```

## 📜 Scripts disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia en modo desarrollo con hot-reload |
| `npm run build` | Compila TypeScript a JavaScript |
| `npm start` | Ejecuta la versión compilada (producción) |
| `npm run lint` | Analiza el código con ESLint |
| `npm run format` | Formatea el código con Prettier |

## 🔧 Tecnologías

- **Node.js** - Runtime de JavaScript
- **Express** - Framework web minimalista
- **TypeScript** - JavaScript con tipos
- **RxJS** - Programación reactiva
- **dotenv** - Variables de entorno

## 📁 Agregar un nuevo endpoint

1. Crea el modelo en `src/models/`
2. Crea el repository en `src/repositories/`
3. Crea el service en `src/services/`
4. Crea el controller en `src/controllers/`
5. Crea las rutas en `src/routes/`
6. Registra las rutas en `src/routes/index.ts`

## 📝 Licencia

MIT
