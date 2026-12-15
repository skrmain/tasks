import { AppError, NotFoundError } from '../../errors/app-error.js';

import type { UpdateTaskInput, CreateTaskInput } from './task.schema.js';
import { taskRepository } from './task.repository.js';

export const taskService = {
    createTask: async (data: CreateTaskInput) => {
        return taskRepository.createTask(data);
    },

    getTasks: async () => {
        return taskRepository.getTasks();
    },

    updateTask: async (id: string, updatedFields: UpdateTaskInput) => {
        const task = await taskRepository.getTaskById(id);
        if (!task || task.isDeleted) throw new NotFoundError('Task not found');

        if (task.completed) throw new AppError('Cannot update a completed task', '', 400);

        return taskRepository.updateTask(id, updatedFields);
    },

    deleteTask: async (id: string) => {
        const task = await taskRepository.getTaskById(id);
        if (!task || task.isDeleted) throw new NotFoundError('Task not found');

        return taskRepository.deleteTask(id);
    },
};
