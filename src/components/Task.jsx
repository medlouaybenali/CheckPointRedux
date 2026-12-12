import { useDispatch } from "react-redux";
import { DeleteTask, EditTask } from "../Redux/reducers/taskSlice";
import { useState } from "react";

function Task({ task }) {
  const { id, description, isDone } = task;
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [editedDescription, setEditedDescription] = useState(description);
  const [editedIsDone, setEditedIsDone] = useState(isDone);
  const handleDelete = () => {
    dispatch(DeleteTask(id));
  };
  const handleSave = () => {
    dispatch(
      EditTask({ id, description: editedDescription, isDone: editedIsDone }),
    );
    setIsEditing(false);
  };
  return (
    <div className="card mt-4">
      <div className="card-body">
        {isEditing ? (
          <div className="d-flex gap-2 align-items-center">
            <input
              type="text"
              value={editedDescription}
              onChange={(e) => setEditedDescription(e.target.value)}
              className="form-control flex-grow-1"
            />
            <label className="mb-0">Done</label>
            <input
              type="checkbox"
              checked={editedIsDone}
              onChange={(e) => setEditedIsDone(e.target.checked)}
              className="form-check-input flex-shrink-0"
            />
            <button onClick={handleSave} className="btn btn-sm btn-primary">
              Save
            </button>
          </div>
        ) : (
          <div className="d-flex justify-content-between align-items-center">
            <p className="card-text">{description}</p>
            {isDone ? (
              <p className="card-text badge text-bg-success mb-0">Done</p>
            ) : (
              <p className="card-text badge text-bg-secondary mb-0">Not Done</p>
            )}
          </div>
        )}

        <div className="d-flex gap-2 mt-3">
          <button onClick={handleDelete} className="btn btn-sm btn-danger">
            Delete
          </button>
          <button
            onClick={() => setIsEditing(true)}
            className="btn btn-sm btn-warning"
          >
            Edit
          </button>
        </div>
      </div>
    </div>
  );
}

export default Task;
