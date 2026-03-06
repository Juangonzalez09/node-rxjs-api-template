import { Router } from 'express';
import * as taskController from '../controllers/task.controller';

const router = Router();

// Definimos qué función maneja cada URL + método HTTP
router.get('/', taskController.getAll);         // GET /api/tasks
router.get('/:id', taskController.getById);     // GET /api/tasks/123
router.post('/', taskController.create);        // POST /api/tasks
router.put('/:id', taskController.update);      // PUT /api/tasks/123
router.delete('/:id', taskController.remove);   // DELETE /api/tasks/123

export default router;
