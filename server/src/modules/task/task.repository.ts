import mongoose from 'mongoose';

import type { CreateTaskInput, UpdateTaskInput } from './task.schema.js';
import { TaskModel } from './task.model.js';

export const taskRepository = {
    createTask: async (data: CreateTaskInput) => {
        return TaskModel.create(data);
    },

    getTasks: async () => {
        return TaskModel.find();
    },

    getTaskById: async (id: string) => {
        if (!mongoose.isObjectIdOrHexString(id)) return null;
        return TaskModel.findById(id);
    },

    updateTask: async (id: string, updatedFields: UpdateTaskInput) => {
        return TaskModel.findByIdAndUpdate(id, updatedFields, {
            returnDocument: 'after',
            runValidators: true,
        });
    },

    deleteTask: async (id: string) => {
        return TaskModel.findByIdAndUpdate(
            id,
            { isDeleted: true, deletedAt: new Date() },
            { returnDocument: 'after', runValidators: true },
        );
    },
};
