// src/pages/MyJobs.jsx

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import {
  getJobsByRecruiter,
  deleteJob,
  updateJob
} from "../services/jobService";
import "../styles/MyJobs.css";

function MyJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    location: "",
    category: "",
    type: "",
    salaryMin: "",
    salaryMax: ""
  });

  const recruiterId =
    localStorage.getItem("userId") || 1;

  const loadJobs = async () => {
    try {
      setLoading(true);
      const res =
        await getJobsByRecruiter(recruiterId);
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

  const handleDelete = async (id) => {
    try {
      await deleteJob(id);
      toast.success("Job deleted");
      loadJobs();
    } catch (error) {
      toast.error("Delete failed");
    }
  };

  const openEdit = (job) => {
    setEditId(job.id);

    setForm({
      title: job.title || "",
      location: job.location || "",
      category: job.category || "",
      type: job.type || "",
      salaryMin: job.salaryMin || "",
      salaryMax: job.salaryMax || ""
    });
  };

  const handleUpdate = async () => {
    try {
      await updateJob(editId, form);
      toast.success("Job updated");
      setEditId(null);
      loadJobs();
    } catch (error) {
      toast.error("Update failed");
    }
  };

  return (
    <div className="myjobs-page">

      <h1>My Posted Jobs</h1>

      {loading ? (
        <p className="empty-text">
          Loading jobs...
        </p>
      ) : jobs.length === 0 ? (
        <p className="empty-text">
          No jobs posted yet.
        </p>
      ) : (
        <div className="jobs-grid">

          {jobs.map((job) => (
            <div
              className="job-card"
              key={job.id}
            >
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
                <b>Type:</b> {job.type}
              </p>

              <p>
                <b>Salary:</b> ₹
                {job.salaryMin} - ₹
                {job.salaryMax}
              </p>

              <div className="job-actions">

                <Link
                  to={`/manage-applicants/${job.id}`}
                  className="manage-btn"
                >
                  Applicants
                </Link>

                <button
                  className="edit-btn"
                  onClick={() =>
                    openEdit(job)
                  }
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() =>
                    handleDelete(job.id)
                  }
                >
                  Delete
                </button>

              </div>

              {editId === job.id && (
                <div className="edit-form">

                  <input
                    placeholder="Title"
                    value={form.title}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        title:
                          e.target.value
                      })
                    }
                  />

                  <input
                    placeholder="Location"
                    value={form.location}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        location:
                          e.target.value
                      })
                    }
                  />

                  <input
                    placeholder="Category"
                    value={form.category}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        category:
                          e.target.value
                      })
                    }
                  />

                  <button
                    className="save-btn"
                    onClick={
                      handleUpdate
                    }
                  >
                    Save Changes
                  </button>

                </div>
              )}

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default MyJobs;