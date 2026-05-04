// src/pages/BookmarkedJobs.jsx

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import "../styles/BookmarkedJobs.css";

function BookmarkedJobs() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const saved =
      JSON.parse(
        localStorage.getItem(
          "bookmarkedJobs"
        )
      ) || [];

    setJobs(saved);
  }, []);

  const removeBookmark = (id) => {
    const updated = jobs.filter(
      (job) => job.id !== id
    );

    setJobs(updated);

    localStorage.setItem(
      "bookmarkedJobs",
      JSON.stringify(updated)
    );

    toast.success(
      "Bookmark removed"
    );
  };

  return (
    <div className="bookmark-page">

      <h1>Saved Jobs</h1>

      <p className="bookmark-subtitle">
        Your shortlisted opportunities
        for future applications.
      </p>

      {jobs.length === 0 ? (
        <div className="empty-box">
          <h2>No saved jobs yet</h2>

          <p>
            Explore jobs and bookmark
            the best ones.
          </p>

          <Link
            to="/jobs"
            className="browse-btn"
          >
            Browse Jobs
          </Link>
        </div>
      ) : (
        <div className="bookmark-grid">

          {jobs.map((job) => (
            <div
              className="bookmark-card"
              key={job.id}
            >
              <p className="save-badge">
                Saved
              </p>

              <h2>{job.title}</h2>

              <p>
                <b>Location:</b>{" "}
                {job.location}
              </p>

              <p>
                <b>Category:</b>{" "}
                {job.category}
              </p>

              <p>
                <b>Type:</b>{" "}
                {job.type}
              </p>

              <p>
                <b>Salary:</b> ₹
                {job.salaryMin} - ₹
                {job.salaryMax}
              </p>

              <div className="bookmark-actions">

                <Link
                  to={`/job/${job.id}`}
                  className="view-btn"
                >
                  View Job
                </Link>

                <button
                  className="remove-btn"
                  onClick={() =>
                    removeBookmark(
                      job.id
                    )
                  }
                >
                  Remove
                </button>

              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default BookmarkedJobs;