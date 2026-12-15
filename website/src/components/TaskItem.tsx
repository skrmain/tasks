import { useEffect, useRef, useState } from "react";
import type { Task } from "../types";

interface TaskItemProps {
  task: Task;
  startInEditMode: boolean;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  updateTask: (id: string, newTitle: string) => void;
}

export const TaskItem = ({
  task,
  startInEditMode,
  toggleTask,
  deleteTask,
  updateTask,
}: TaskItemProps) => {
  const [isEditing, setIsEditing] = useState(startInEditMode);
  const inputRef = useRef<HTMLInputElement>(null);
  const [taskTitle, setTaskTitle] = useState(task.title);

  useEffect(() => {
    if (isEditing) inputRef.current?.focus();
  }, [isEditing]);

  return (
    <li className="task-item">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
      />
      <div
        className="details"
        onClick={() => {
          if (task.completed) return;
          setIsEditing(true);
        }}
      >
        {isEditing ? (
          <>
            <input
              ref={inputRef}
              value={taskTitle}
              onBlur={() => {
                updateTask(task.id, taskTitle);
                setIsEditing(false);
              }}
              onChange={(e) => {
                setTaskTitle(e.currentTarget.value);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  updateTask(task.id, taskTitle);
                  setIsEditing(false);
                }
              }}
            />
          </>
        ) : (
          <>
            <h2 className={task.completed ? "strikethrough" : ""}>
              {task.title}
            </h2>
            {task.description ? <p>{task.description}</p> : null}
          </>
        )}
      </div>
      <div>
        <button onClick={() => deleteTask(task.id)}>Delete</button>
      </div>
    </li>
  );
};
