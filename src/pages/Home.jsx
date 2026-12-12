import React from "react";
import { Link } from "react-router";

function Home() {
  return (
    <div className="container text-center text-white py-5">
      <h1 className="display-4 fw-bold">
        Welcome to TO
        <span className="text-primary">DO</span>
      </h1>
      <h3 className="text-muted mb-4">
        Manage your tasks and stay productive.
      </h3>
      <Link to="/tasks" className="btn btn-primary">
        Go to My Tasks
      </Link>
    </div>
  );
}

export default Home;
