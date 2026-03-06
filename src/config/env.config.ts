import dotenv from 'dotenv';

// Carga las variables del archivo .env
dotenv.config();

// Exportamos las variables que necesitamos
export const PORT = process.env.PORT || 3000;
export const NODE_ENV = process.env.NODE_ENV || 'development';
