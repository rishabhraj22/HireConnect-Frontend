import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  getAllJobs,
  searchByTitle,
  getByLocation,
  getByCategory
} from "../services/jobService";

import "../styles/Jobs.css";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);

  const role = localStorage.getItem("role");

  const loadJobs = async () => {
    try {
      setLoading(true);
      const res = await getAllJobs();
      setJobs(res.data);
    } catch (error) {
      console.error(error);
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJobs();
  }, []);

  const handleSearch = async () => {
    try {
      setLoading(true);

      if (title.trim()) {
        const res = await searchByTitle(title);
        setJobs(res.data);
        setLoading(false);
        return;
      }

      if (location.trim()) {
        const res = await getByLocation(location);
        setJobs(res.data);
        setLoading(false);
        return;
      }

      if (category.trim()) {
        const res = await getByCategory(category);
        setJobs(res.data);
        setLoading(false);
        return;
      }

      loadJobs();

    } catch (error) {
      console.error(error);
      setJobs([]);
      setLoading(false);
    }
  };

  const clearFilters = () => {
    setTitle("");
    setLocation("");
    setCategory("");
    loadJobs();
  };

  const bookmarkJob = (job) => {
    let saved =
      JSON.parse(localStorage.getItem("bookmarkedJobs")) || [];

    const exists = saved.find((j) => j.id === job.id);

    if (!exists) {
      saved.push(job);
      localStorage.setItem(
        "bookmarkedJobs",
        JSON.stringify(saved)
      );
      alert("Job bookmarked!");
    } else {
      alert("Already bookmarked.");
    }
  };

  return (
    <div className="jobs-page">

      <h1>Find Your Next Opportunity</h1>

      <div className="filter-bar">

        <input
          type="text"
          placeholder="Search by Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <button onClick={handleSearch}>
          Search
        </button>

        <button onClick={clearFilters}>
          Clear
        </button>

      </div>

      <div className="jobs-grid">

        {loading ? (
          <p className="no-jobs">Loading jobs...</p>
        ) : jobs.length === 0 ? (
          <p className="no-jobs">
            No jobs found.
          </p>
        ) : (
          jobs.map((job) => (
            <div
              className="job-card"
              key={job.id}
            >
              <h2>{job.title}</h2>

              <p>
                <b>Category:</b> {job.category}
              </p>

              <p>
                <b>Location:</b> {job.location}
              </p>

              <p>
                <b>Type:</b> {job.type}
              </p>

              <p>
                <b>Salary:</b> ₹
                {job.salaryMin} - ₹
                {job.salaryMax}
              </p>

              <Link
                to={`/job/${job.id}`}
                className="apply-btn"
              >
                View Details
              </Link>

              {role === "CANDIDATE" && (
                <button
                  className="delete-btn"
                  onClick={() =>
                    bookmarkJob(job)
                  }
                >
                  Bookmark
                </button>
              )}
            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default Jobs;