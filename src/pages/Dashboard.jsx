import React from "react";
import { Link } from "react-router-dom";
import "../styles/Dashboard.css";

function Dashboard() {
  const email =
    localStorage.getItem("email") || "Recruiter";

  const username = email.split("@")[0];

  return (
    <div className="dashboard-page">

      <h1>Recruiter Dashboard</h1>

      <p className="dashboard-subtitle">
        Welcome back, {username} 👋
      </p>

      {/* Stats */}
      <div className="cards-grid">

        <div className="dash-card">
          <h2>18</h2>
          <p>Active Jobs</p>
        </div>

        <div className="dash-card">
          <h2>246</h2>
          <p>Total Applicants</p>
        </div>

        <div className="dash-card">
          <h2>32</h2>
          <p>Shortlisted</p>
        </div>

        <div className="dash-card">
          <h2>12</h2>
          <p>Interviews</p>
        </div>

      </div>

      {/* Actions */}
      <div className="action-grid">

        <Link
          to="/post-job"
          className="action-btn"
        >
          <h3>Post Job</h3>
          <p>
            Create new openings and hire
            faster.
          </p>
        </Link>

        <Link
          to="/my-jobs"
          className="action-btn"
        >
          <h3>My Jobs</h3>
          <p>
            Manage all jobs you have
            posted.
          </p>
        </Link>

        <Link
          to="/shortlisted-candidates"
          className="action-btn"
        >
          <h3>Shortlisted</h3>
          <p>
            View top candidates selected
            for hiring.
          </p>
        </Link>

        <Link
          to="/interviews"
          className="action-btn"
        >
          <h3>Interviews</h3>
          <p>
            Schedule and track candidate
            interviews.
          </p>
        </Link>

        <Link
          to="/analytics"
          className="action-btn"
        >
          <h3>Analytics</h3>
          <p>
            Monitor hiring funnel and
            growth.
          </p>
        </Link>

        <Link
          to="/subscriptions"
          className="action-btn"
        >
          <h3>Plans</h3>
          <p>
            Upgrade subscription and tools.
          </p>
        </Link>

      </div>

    </div>
  );
}

export default Dashboard;