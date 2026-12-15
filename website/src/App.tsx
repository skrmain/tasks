import { useCallback, useEffect, useState } from "react";

import type { Task } from "./types";
import { TaskItem } from "./components/TaskItem";

const TASKS: Task[] = [
  {
    id: "1",
    title: "Task 1",
    // description: "This is task 1",
    completed: false,
    isDeleted: false,
  },
  {
    id: "2",
    title: "Task 2",
    // description: "This is task 2",
    completed: true,
    isDeleted: false,
  },
  {
    id: "3",
    title: "Task 3",
    // description: "This is task 3",
    completed: false,
    isDeleted: false,
  },
];

export const App = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskId, setNewTaskId] = useState<string | null>(null);

  const addEmptyTask = () => {
    const newTask: Task = {
      id: tasks.length + 1 + "",
      title: "",
      completed: false,
      isDeleted: false,
    };

    setNewTaskId(newTask.id);
    setTasks([...tasks, newTask]);
  };

  const toggleTask = useCallback(
    (id: string) => {
      for (const task of tasks) {
        if (task.id === id) {
          task.completed = !task.completed;
        }
      }
      setTasks([...tasks]);
    },
    [tasks],
  );

  const deleteTask = useCallback(
    (id: string) => {
      for (const task of tasks) {
        if (task.id === id) {
          task.isDeleted = true;
        }
      }
      setTasks([...tasks]);
    },
    [tasks],
  );

  const updateTask = useCallback(
    (id: string, newTitle: string) => {
      for (const task of tasks) {
        if (task.id === id) {
          task.title = newTitle;
        }
      }
      setTasks([...tasks]);
    },
    [tasks],
  );

  useEffect(() => {
    setTasks([...TASKS]);
  }, []);

  return (
    <div className="main-container">
      <div className="tasks">
        <h1>My Today Tasks</h1>
        <div
          style={{
            marginLeft: "2rem",
            marginBottom: ".5rem",
            color: "blue",
            cursor: "pointer",
          }}
          onClick={addEmptyTask}
        >
          Add new task
        </div>
        <div className="task-container">
          <ul>
            {tasks
              .filter((t) => !t.isDeleted)
              .sort((a, b) => (a.completed ? 1 : -1))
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
