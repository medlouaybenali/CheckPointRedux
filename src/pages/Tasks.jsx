import { Link } from "react-router";
import AddTask from "../components/AddTask";
import ListTask from "../components/ListTask";

function Tasks() {
  return (
    <div className="container py-5 ">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <h2 className="fw-bold fs-1 text-white">
            TO<span className="text-primary">DO</span>
          </h2>
          <h4 className="text-muted">Manage Your Tasks Easily</h4>
          <hr className="my-4" />
          <Link to="/" className="btn btn-outline-primary mb-4">
            Back to Home
          </Link>
          <div className="card shadow-sm border-1 mb-4">
            <div className="card-body p-4">
              <AddTask />
            </div>
          </div>
          <div className="card shadow-sm border-1 mb-4">
            <div className="card-body p-4">
              <ListTask />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Tasks;
