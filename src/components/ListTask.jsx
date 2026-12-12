import { useSelector } from "react-redux";
import Task from "./Task.jsx";
import { useState } from "react";
function ListTask() {
  const tasks = useSelector((state) => state.tasks.tasks);

  const [filter, setFilter] = useState("All");
  const filtered = tasks.filter(
    (task) => task.isDone === (filter === "true") || filter === "All",
  );
  return (
    <>
      <div className="d-flex justify-content-between align-items-center mx-2">
        <div>
          <h1 className="mb-0">Your Tasks</h1>
          <span className="text-muted">({tasks.length} tasks)</span>
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="form-select w-auto"
        >
          <option value="All">All</option>
          <option value={true}>Done</option>
          <option value={false}>Not Done</option>
        </select>
      </div>
      {filtered.length > 0 ? (
        filtered.map((task) => <Task key={task.id} task={task} />)
      ) : (
        <p className="text-center text-muted py-4">
          No tasks found. Add a new task to get started!
        </p>
      )}
    </>
  );
}

export default ListTask;
