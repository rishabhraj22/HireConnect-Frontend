// src/pages/AdminJobs.jsx

import React from "react";
import "../styles/AdminJobs.css";

function AdminJobs() {
  return (
    <div className="jobs-admin-page">

      <h1 className="jobs-title">Job Monitoring</h1>
      <p className="jobs-subtitle">
        Review jobs, flagged listings and hiring activity.
      </p>

      {/* Stats */}
      <div className="jobs-stats">

        <div className="jobs-stat-card">
          <h2>2.8K+</h2>
          <p>Live Jobs</p>
        </div>

        <div className="jobs-stat-card warning">
          <h2>120+</h2>
          <p>Flagged Listings</p>
        </div>

        <div className="jobs-stat-card success">
          <h2>480+</h2>
          <p>Closed This Week</p>
        </div>

      </div>

      {/* Job List */}
      <div className="jobs-grid">

        <div className="job-card-admin">
          <h3 className="job-title">Java Developer</h3>
          <p className="job-meta">Bangalore • Full Time</p>
          <span className="job-status active">Active</span>

          <div className="job-actions">
            <button className="view">View</button>
            <button className="flag">Flag</button>
            <button className="delete">Delete</button>
          </div>
        </div>

        <div className="job-card-admin">
          <h3 className="job-title">React Developer</h3>
          <p className="job-meta">Indore • Remote</p>
          <span className="job-status flagged">Flagged</span>

          <div className="job-actions">
            <button className="view">View</button>
            <button className="approve">Approve</button>
            <button className="delete">Delete</button>
          </div>
        </div>

      </div>

    </div>
  );
}

export default AdminJobs;