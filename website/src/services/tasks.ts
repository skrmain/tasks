import type { Task } from '../types';

type TaskUpdate = Pick<Partial<Task>, 'title' | 'description' | 'completed'>;

export const createTodo = async (title: string): Promise<Task> => {
    const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
    });
    if (!response.ok) {
        throw new Error(`Unable to create task (${response.status}).`);
    }

    return (await response.json()) as Task;
};

export const getTodos = async (signal?: AbortSignal): Promise<Task[]> => {
    const response = await fetch('/api/tasks', { signal });
    if (!response.ok) {
        throw new Error(`Unable to load tasks (${response.status}).`);
    }

    return (await response.json()) as Task[];
};

export const updateTodo = async (id: string, updates: TaskUpdate): Promise<Task> => {
    const response = await fetch(`/api/tasks/${encodeURIComponent(id)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
    });
    if (!response.ok) {
        throw new Error(`Unable to update task (${response.status}).`);
    }

    return (await response.json()) as Task;
};

export const deleteTodo = async (id: string): Promise<void> => {
    const response = await fetch(`/api/tasks/${encodeURIComponent(id)}`, { method: 'DELETE' });
    if (!response.ok) {
        throw new Error(`Unable to delete task (${response.status}).`);
    }
};
