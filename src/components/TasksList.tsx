import { useState } from "react";
import type { FormEvent } from "react";
import type { Task, TaskStatus } from "../types";

interface TasksListProps {
  tasks: Task[];
  onAdd: (label: string) => void;
  onSetStatus: (id: string, status: TaskStatus) => void;
  onDelete?: (id: string) => void;
  limit?: number;
  compact?: boolean;
}

function TasksList({ tasks, onAdd, onSetStatus, onDelete, limit, compact }: TasksListProps) {
  const [draft, setDraft] = useState("");
  const visible = limit ? tasks.slice(0, limit) : tasks;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    onAdd(draft);
    setDraft("");
  };

  const toggleDone = (task: Task) => {
    onSetStatus(task.id, task.status === "done" ? "todo" : "done");
  };

  return (
    <div className="panel-card">
      <div className="panel-card__header">
        <h3>{compact ? "Today's tasks" : "Tasks"}</h3>
      </div>

      <form className="tasks-add-form" onSubmit={handleSubmit}>
        <input
          className="tasks-add-form__input"
          placeholder="Add a task…"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          aria-label="New task"
          maxLength={80}
        />
        <button type="submit" className="tasks-add-form__btn">
          + Add
        </button>
      </form>

      {visible.length === 0 ? (
        <p className="panel-card__empty">Nothing on your list yet.</p>
      ) : (
        <ul className="tasks-list">
          {visible.map((task) => (
            <li key={task.id} className="tasks-list__item">
              <button
                className={`tasks-list__check ${task.status === "done" ? "is-done" : ""}`}
                onClick={() => toggleDone(task)}
                aria-label={task.status === "done" ? "Mark as not done" : "Mark as done"}
              >
                {task.status === "done" && "✓"}
              </button>
              <span className={`tasks-list__label ${task.status === "done" ? "is-done" : ""}`}>
                {task.label}
              </span>
              <span className={`tasks-list__status tasks-list__status--${task.status}`}>
                {task.status === "in-progress" ? "In progress" : task.status === "done" ? "Completed" : "Todo"}
              </span>
              {onDelete && (
                <button
                  className="tasks-list__delete"
                  onClick={() => onDelete(task.id)}
                  aria-label={`Delete ${task.label}`}
                >
                  ×
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TasksList;
