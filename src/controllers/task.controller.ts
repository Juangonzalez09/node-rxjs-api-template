import { Request, Response } from 'express';
import * as taskService from '../services/task.service';

// GET /api/tasks - Obtener todas las tareas
export function getAll(_req: Request, res: Response): void {
  taskService.getAllTasks().subscribe({
    next: (tasks) => res.json(tasks),
    error: (err) => res.status(500).json({ error: err.message }),
  });
}

// GET /api/tasks/:id - Obtener una tarea por ID
export function getById(req: Request, res: Response): void {
  const id = parseInt(req.params.id as string, 10);

  taskService.getTaskById(id).subscribe({
    next: (task) => res.json(task),
    error: (err) => res.status(404).json({ error: err.message }),
  });
}

// POST /api/tasks - Crear una tarea
export function create(req: Request, res: Response): void {
  const data = req.body;

  taskService.createTask(data).subscribe({
    next: (task) => res.status(201).json(task),
    error: (err) => res.status(400).json({ error: err.message }),
  });
}

// PUT /api/tasks/:id - Actualizar una tarea
export function update(req: Request, res: Response): void {
  const id = parseInt(req.params.id as string, 10);
  const data = req.body;

  taskService.updateTask(id, data).subscribe({
    next: (task) => res.json(task),
    error: (err) => res.status(404).json({ error: err.message }),
  });
}

// DELETE /api/tasks/:id - Eliminar una tarea
export function remove(req: Request, res: Response): void {
  const id = parseInt(req.params.id as string, 10);

  taskService.deleteTask(id).subscribe({
    next: () => res.status(204).send(),
    error: (err) => res.status(404).json({ error: err.message }),
  });
}
