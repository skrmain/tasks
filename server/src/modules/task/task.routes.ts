import { Router } from 'express';

import { getTasks, createTask, updateTask, deleteTask } from './task.controller.js';

export const taskRoutes = Router();

taskRoutes.get('/', getTasks);
taskRoutes.post('/', createTask);
taskRoutes.put('/:id', updateTask);
taskRoutes.delete('/:id', deleteTask);
