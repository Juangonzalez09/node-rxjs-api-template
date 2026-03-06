import { Task, CreateTaskDto, UpdateTaskDto } from '../models/task.model';

// "Base de datos" en memoria (array)
// En un proyecto real, aquí conectarías MongoDB, PostgreSQL, etc.
let tasks: Task[] = [];
let nextId = 1;

// Obtener todas las tareas
export function findAll(): Task[] {
  return tasks;
}

// Buscar una tarea por ID
export function findById(id: number): Task | undefined {
  return tasks.find((task) => task.id === id);
}

// Crear una nueva tarea
export function create(data: CreateTaskDto): Task {
  const now = new Date();
  const newTask: Task = {
    id: nextId++,
    title: data.title,
    description: data.description,
    completed: false,
    createdAt: now,
    updatedAt: now,
  };
  tasks.push(newTask);
  return newTask;
}

// Actualizar una tarea existente
export function update(id: number, data: UpdateTaskDto): Task | undefined {
  const task = findById(id);
  if (!task) return undefined;

  // Solo actualiza los campos que vienen en data
  if (data.title !== undefined) task.title = data.title;
  if (data.description !== undefined) task.description = data.description;
  if (data.completed !== undefined) task.completed = data.completed;
  task.updatedAt = new Date();

  return task;
}

// Eliminar una tarea
export function remove(id: number): boolean {
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) return false;

  tasks.splice(index, 1);
  return true;
}
