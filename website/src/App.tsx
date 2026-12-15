import { useCallback, useEffect, useRef, useState } from 'react';

import type { Task } from './types';
import { TaskItem } from './components/TaskItem';
import { createTodo, deleteTodo, getTodos, updateTodo } from './services/tasks';

export const App = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [newTaskId, setNewTaskId] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const pendingTaskSaves = useRef(new Set<string>());

    const addEmptyTask = () => {
        const newTask: Task = {
            id: tasks.length + 1 + '',
            title: '',
            completed: false,
            isDeleted: false,
        };

        setNewTaskId(newTask.id);
        setTasks([...tasks, newTask]);
    };

    const toggleTask = useCallback(
        async (id: string) => {
            const task = tasks.find((currentTask) => currentTask.id === id);
            if (!task) return;

            setError(null);
            try {
                const updatedTask = await updateTodo(id, { completed: !task.completed });
                setTasks((currentTasks) =>
                    currentTasks.map((currentTask) => (currentTask.id === id ? updatedTask : currentTask)),
                );
            } catch (requestError: unknown) {
                setError(requestError instanceof Error ? requestError.message : 'Unable to update task.');
            }
        },
        [tasks],
    );

    const deleteTask = useCallback(async (id: string) => {
        setError(null);
        try {
            await deleteTodo(id);
            setTasks((currentTasks) =>
                currentTasks.map((task) => (task.id === id ? { ...task, isDeleted: true } : task)),
            );
        } catch (requestError: unknown) {
            setError(requestError instanceof Error ? requestError.message : 'Unable to delete task.');
        }
    }, []);

    const updateTask = useCallback(
        async (id: string, newTitle: string) => {
            if (id === newTaskId && !newTitle.trim()) {
                setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
                setNewTaskId(null);
                return;
            }
            if (pendingTaskSaves.current.has(id)) return;

            pendingTaskSaves.current.add(id);
            setError(null);
            try {
                const updatedTask =
                    id === newTaskId ? await createTodo(newTitle) : await updateTodo(id, { title: newTitle });
                setTasks((currentTasks) => currentTasks.map((task) => (task.id === id ? updatedTask : task)));
                if (id === newTaskId) setNewTaskId(null);
            } catch (requestError: unknown) {
                setError(requestError instanceof Error ? requestError.message : 'Unable to save task.');
            } finally {
                pendingTaskSaves.current.delete(id);
            }
        },
        [newTaskId],
    );

    useEffect(() => {
        const controller = new AbortController();

        getTodos(controller.signal)
            .then(setTasks)
            .catch((fetchError: unknown) => {
                if (!controller.signal.aborted) {
                    setError(fetchError instanceof Error ? fetchError.message : 'Unable to load tasks.');
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            });

        return () => controller.abort();
    }, []);

    return (
        <div className="main-container">
            <div className="tasks">
                <h1>My Today Tasks</h1>
                <div
                    style={{
                        marginLeft: '2rem',
                        marginBottom: '.5rem',
                        color: 'blue',
                        cursor: 'pointer',
                    }}
                    onClick={addEmptyTask}
                >
                    Add new task
                </div>
                {isLoading ? <p>Loading tasks...</p> : null}
                {error ? <p role="alert">{error}</p> : null}
                <div className="task-container">
                    <ul>
                        {tasks
                            .filter((t) => !t.isDeleted)
                            .sort((a, b) => Number(a.completed) - Number(b.completed))
                            .map((task) => (
                                <TaskItem
                                    key={task.id}
                                    task={task}
                                    startInEditMode={task.id === newTaskId}
                                    toggleTask={toggleTask}
                                    deleteTask={deleteTask}
                                    updateTask={updateTask}
                                />
                            ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};
