// ═══════════════════════════════════════════════════════════════
// TASK MODEL
// Define la estructura de datos de una Tarea
// ═══════════════════════════════════════════════════════════════

/**
 * Interface principal - Representa una tarea completa en el sistema
 * Todos los campos que la tarea tiene cuando está guardada
 */
export interface Task {
  id: number;
  title: string;
  description?: string; // El ? significa que es opcional
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * DTO para CREAR una tarea
 * DTO = Data Transfer Object (datos que viajan del cliente al servidor)
 * El cliente solo envía lo mínimo necesario, el servidor agrega el resto
 */
export interface CreateTaskDto {
  title: string;
  description?: string;
}

/**
 * DTO para ACTUALIZAR una tarea
 * Todo es opcional porque el cliente puede actualizar solo algunos campos
 * Ejemplo: solo cambiar 'completed' sin tocar el 'title'
 */
export interface UpdateTaskDto {
  title?: string;
  description?: string;
  completed?: boolean;
}
