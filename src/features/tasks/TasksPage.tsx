import { useAppDispatch, useAppState } from "../../context/AppContext";
import TasksList from "../../components/TasksList";

function TasksPage() {
  const { tasks } = useAppState();
  const dispatch = useAppDispatch();

  const todo = tasks.filter((t) => t.status !== "done").length;
  const done = tasks.filter((t) => t.status === "done").length;

  return (
    <div className="page tasks-page">
      <div className="stats-row stats-row--compact">
        <div className="stat-pill">
          <span className="stat-pill__value">{tasks.length}</span>
          <span className="stat-pill__label">Total</span>
        </div>
        <div className="stat-pill">
          <span className="stat-pill__value">{todo}</span>
          <span className="stat-pill__label">Remaining</span>
        </div>
        <div className="stat-pill">
          <span className="stat-pill__value">{done}</span>
          <span className="stat-pill__label">Completed</span>
        </div>
      </div>

      <TasksList
        tasks={tasks}
        onAdd={(label) => dispatch({ type: "ADD_TASK", payload: label })}
        onSetStatus={(id, status) => dispatch({ type: "SET_TASK_STATUS", payload: { id, status } })}
        onDelete={(id) => dispatch({ type: "DELETE_TASK", payload: id })}
      />
    </div>
  );
}

export default TasksPage;
