import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../Redux/reducers/taskSlice.js";

function AddTask() {
  const [description, setDescription] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description.trim()) return;
    dispatch(addTask({ description, isDone: false }));
    setDescription("");
  };

  return (
    <>
      <h3 className="mb-3">Add New Task</h3>
      <form onSubmit={handleSubmit} className="d-flex gap-2">
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What needs to be done?"
          className="form-control flex-grow-1"
        />
        <div>
          <button type="submit" className="btn btn-primary flex-shrink-0">
            Add Task
          </button>
        </div>
      </form>
    </>
  );
}

export default AddTask;
