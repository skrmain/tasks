import type { RequestHandler } from 'express';

import { validateInput } from '../../utils/validation.js';
import { createTaskSchema, updateTaskSchema } from './task.schema.js';

import { taskService } from './task.service.js';

export const createTask: RequestHandler = async (req, res) => {
    const body = validateInput(createTaskSchema, req.body);
    res.status(201).json(await taskService.createTask(body));
};

export const getTasks: RequestHandler = async (_req, res) => {
    res.status(200).json(await taskService.getTasks());
};

export const updateTask: RequestHandler = async (req, res) => {
    const { id } = req.params as { id: string };
    const body = validateInput(updateTaskSchema, req.body);
    res.status(200).json(await taskService.updateTask(id, body));
};

export const deleteTask: RequestHandler = async (req, res) => {
    const { id } = req.params as { id: string };
    res.status(200).json(await taskService.deleteTask(id));
};
