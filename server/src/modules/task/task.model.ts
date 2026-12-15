import mongoose from 'mongoose';
import type { Task } from './task.type.js';

const TaskSchema = new mongoose.Schema<Task>(
    {
        title: { type: String, required: true },
        description: { type: String },
        completed: { type: Boolean, default: false },
        isDeleted: { type: Boolean, default: false },
        deletedAt: { type: Date, required: false },
    },
    {
        timestamps: true,
        toJSON: {
            virtuals: true,
            transform: (_document, result: Record<string, any>) => {
                delete result._id;
                delete result.__v;
                return result;
            },
        },
    },
);

export const TaskModel = mongoose.model<Task>('Task', TaskSchema);
