import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { addJob } from "../services/jobService";
import "../styles/PostJob.css";
import { toast } from "react-toastify";

function PostJob() {
  const navigate = useNavigate();

  const recruiterId =
    Number(localStorage.getItem("userId")) || 101;

  const [job, setJob] = useState({
    title: "",
    category: "",
    type: "",
    location: "",
    salaryMin: "",
    salaryMax: "",
    description: "",
    skills: "",
    experienceRequired: "",
    postedBy: recruiterId,
    status: "OPEN"
  });

  const handleChange = (e) => {
    setJob({
      ...job,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...job,
      salaryMin: Number(job.salaryMin),
      salaryMax: Number(job.salaryMax),
      experienceRequired: Number(job.experienceRequired),
      postedBy: recruiterId
    };

    try {
      await addJob(payload);

      toast.success("Job posted successfully!");

      navigate("/my-jobs");
    } catch (error) {
      console.error(error);
      toast.error("Failed to post job");
    }
  };

  return (
    <div className="postjob-page">
      <div className="top-links">
        <Link to="/dashboard" className="nav-btn">
          ← Dashboard
        </Link>

        <Link to="/my-jobs" className="nav-btn">
          View My Jobs
        </Link>
      </div>

      <h1>Post New Job</h1>

      <form
        onSubmit={handleSubmit}
        className="postjob-form"
      >
        <input
          name="title"
          placeholder="Job Title"
          value={job.title}
          onChange={handleChange}
          required
        />

        <input
          name="category"
          placeholder="Category"
          value={job.category}
          onChange={handleChange}
          required
        />

        <input
          name="type"
          placeholder="Type"
          value={job.type}
          onChange={handleChange}
          required
        />

        <input
          name="location"
          placeholder="Location"
          value={job.location}
          onChange={handleChange}
          required
        />

        <input
          name="salaryMin"
          placeholder="Min Salary"
          value={job.salaryMin}
          onChange={handleChange}
          required
        />

        <input
          name="salaryMax"
          placeholder="Max Salary"
          value={job.salaryMax}
          onChange={handleChange}
          required
        />

        <input
          name="skills"
          placeholder="Skills"
          value={job.skills}
          onChange={handleChange}
          required
        />

        <input
          name="experienceRequired"
          placeholder="Experience Required"
          value={job.experienceRequired}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={job.description}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Post Job
        </button>
      </form>
    </div>
  );
}

export default PostJob;