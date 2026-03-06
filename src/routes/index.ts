import { Router } from 'express';
import taskRoutes from './task.routes';

const router = Router();

// Monta las rutas de cada recurso bajo su prefijo
router.use('/tasks', taskRoutes);  // /api/tasks/*

// Aquí agregarías más recursos:
// router.use('/users', userRoutes);
// router.use('/products', productRoutes);

export default router;
