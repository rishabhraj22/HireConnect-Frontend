import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";

import {
  getJobById,
  applyJob,
  getApplicationsByCandidate
} from "../services/api";

import "../styles/JobDetails.css";

function JobDetails() {
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [alreadyApplied, setAlreadyApplied] = useState(false);

  const role = localStorage.getItem("role");
  const candidateId = localStorage.getItem("userId") || 1;

  /* Load job */
  const loadJob = async () => {
    try {
      setLoading(true);
      const res = await getJobById(id);
      setJob(res.data);
    } catch (error) {
      console.error(error);
      setJob(null);
    } finally {
      setLoading(false);
    }
  };

  /* Check if already applied */
  const checkIfApplied = async () => {
    try {
      const res = await getApplicationsByCandidate(candidateId);

      const found = res.data.some(
        (app) => app.jobId === Number(id)
      );

      if (found) {
        setAlreadyApplied(true);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadJob();

    if (role === "CANDIDATE") {
      checkIfApplied();
    }
  }, [id]);

  /* Apply */
  const handleApply = async () => {
    try {
      setApplying(true);

      await applyJob({
        candidateId: Number(candidateId),
        jobId: Number(id)
      });

      toast.success("Application submitted successfully!");
      setAlreadyApplied(true);

    } catch (error) {
      console.error(error);

      if (error.response?.status === 409) {
        toast.warning("You already applied for this job");
        setAlreadyApplied(true);
      } else {
        toast.error("Application failed");
      }

    } finally {
      setApplying(false);
    }
  };

  /* UI states */
  if (loading) {
    return (
      <div className="details-page">
        <p className="state-text">Loading job details...</p>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="details-page">
        <p className="state-text">Job not found.</p>
      </div>
    );
  }

  return (
    <div className="details-page">
      <div className="details-card">

        <p className="job-badge">Hiring Now</p>

        <h1>{job.title}</h1>

        <div className="info-grid">

          <div className="mini-box">
            <h3>Location</h3>
            <p>{job.location}</p>
          </div>

          <div className="mini-box">
            <h3>Category</h3>
            <p>{job.category}</p>
          </div>

          <div className="mini-box">
            <h3>Type</h3>
            <p>{job.type}</p>
          </div>

          <div className="mini-box">
            <h3>Salary</h3>
            <p>₹{job.salaryMin} - ₹{job.salaryMax}</p>
          </div>

        </div>

        <div className="desc-box">
          <h2>Job Description</h2>
          <p>
            {job.description ||
              "We are looking for talented professionals who are passionate about building great products and growing with the team."}
          </p>
        </div>

        {role === "CANDIDATE" && (
          <button
            className="apply-btn"
            onClick={handleApply}
            disabled={applying || alreadyApplied}
          >
            {alreadyApplied
              ? "Applied"
              : applying
              ? "Applying..."
              : "Apply Now"}
          </button>
        )}

      </div>
    </div>
  );
}

export default JobDetails;