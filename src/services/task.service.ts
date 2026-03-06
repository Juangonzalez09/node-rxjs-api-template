import { Observable, of, throwError } from 'rxjs';
import { Task, CreateTaskDto, UpdateTaskDto } from '../models/task.model';
import * as taskRepository from '../repositories/task.repository';

// Obtener todas las tareas
export function getAllTasks(): Observable<Task[]> {
  const tasks = taskRepository.findAll();
  return of(tasks); // of() convierte el array en un Observable
}

// Obtener una tarea por ID
export function getTaskById(id: number): Observable<Task> {
  const task = taskRepository.findById(id);

  if (!task) {
    // throwError crea un Observable que emite un error
    return throwError(() => new Error('Task not found'));
  }

  return of(task);
}

// Crear una nueva tarea
export function createTask(data: CreateTaskDto): Observable<Task> {
  // Validación simple: el título es requerido
  if (!data.title || data.title.trim() === '') {
    return throwError(() => new Error('Title is required'));
  }

  const task = taskRepository.create(data);
  return of(task);
}

// Actualizar una tarea
export function updateTask(id: number, data: UpdateTaskDto): Observable<Task> {
  const task = taskRepository.update(id, data);

  if (!task) {
    return throwError(() => new Error('Task not found'));
  }

  return of(task);
}

// Eliminar una tarea
export function deleteTask(id: number): Observable<boolean> {
  const deleted = taskRepository.remove(id);

  if (!deleted) {
    return throwError(() => new Error('Task not found'));
  }

  return of(true);
}
