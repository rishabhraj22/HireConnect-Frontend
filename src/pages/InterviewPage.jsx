// src/pages/InterviewPage.jsx

import React, { useState } from "react";
import { toast } from "react-toastify";
import "../styles/InterviewPage.css";

function InterviewPage() {
  const [form, setForm] = useState({
    candidate: "",
    jobRole: "",
    date: "",
    time: "",
    mode: "Online"
  });

  const [interviews, setInterviews] =
    useState([
      {
        id: 1,
        candidate: "Rohit Sharma",
        jobRole: "Java Developer",
        date: "2026-05-02",
        time: "11:00",
        mode: "Online",
        status: "Scheduled"
      }
    ]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.value
    });
  };

  const scheduleInterview = () => {
    if (
      !form.candidate ||
      !form.jobRole ||
      !form.date ||
      !form.time
    ) {
      toast.error(
        "Fill all fields"
      );
      return;
    }

    const newInterview = {
      id: Date.now(),
      ...form,
      status: "Scheduled"
    };

    setInterviews([
      newInterview,
      ...interviews
    ]);

    toast.success(
      "Interview scheduled!"
    );

    setForm({
      candidate: "",
      jobRole: "",
      date: "",
      time: "",
      mode: "Online"
    });
  };

  const updateStatus = (
    id,
    status
  ) => {
    const updated =
      interviews.map((item) =>
        item.id === id
          ? {
              ...item,
              status
            }
          : item
      );

    setInterviews(updated);

    toast.success(
      `Marked as ${status}`
    );
  };

  const removeInterview = (id) => {
    setInterviews(
      interviews.filter(
        (item) => item.id !== id
      )
    );

    toast.success(
      "Interview removed"
    );
  };

  const scheduled =
    interviews.filter(
      (i) =>
        i.status ===
        "Scheduled"
    ).length;

  const completed =
    interviews.filter(
      (i) =>
        i.status ===
        "Completed"
    ).length;

  const cancelled =
    interviews.filter(
      (i) =>
        i.status ===
        "Cancelled"
    ).length;

  return (
    <div className="interview-page">

      <div className="interview-container">

        <h1 className="interview-title">
          Interview Management
        </h1>

        {/* Stats */}
        <div className="stats-grid">

          <div className="stat-card blue">
            {scheduled}
            <span>
              Scheduled
            </span>
          </div>

          <div className="stat-card green">
            {completed}
            <span>
              Completed
            </span>
          </div>

          <div className="stat-card red">
            {cancelled}
            <span>
              Cancelled
            </span>
          </div>

        </div>

        {/* Form */}
        <div className="interview-form-card">

          <div className="interview-grid">

            <input
              name="candidate"
              placeholder="Candidate Name"
              value={
                form.candidate
              }
              onChange={
                handleChange
              }
            />

            <input
              name="jobRole"
              placeholder="Job Role"
              value={
                form.jobRole
              }
              onChange={
                handleChange
              }
            />

            <input
              type="date"
              name="date"
              value={form.date}
              onChange={
                handleChange
              }
            />

            <input
              type="time"
              name="time"
              value={form.time}
              onChange={
                handleChange
              }
            />

            <select
              name="mode"
              value={form.mode}
              onChange={
                handleChange
              }
            >
              <option>
                Online
              </option>
              <option>
                Offline
              </option>
            </select>

          </div>

          <button
            className="schedule-btn"
            onClick={
              scheduleInterview
            }
          >
            Schedule Interview
          </button>

        </div>

        {/* List */}
        <h2 className="section-title">
          Upcoming Interviews
        </h2>

        <div className="interview-list">

          {interviews.map(
            (item) => (
              <div
                className="interview-card"
                key={item.id}
              >
                <h3>
                  {
                    item.candidate
                  }
                </h3>

                <p>
                  Role:{" "}
                  {
                    item.jobRole
                  }
                </p>

                <p>
                  Date:{" "}
                  {
                    item.date
                  }
                </p>

                <p>
                  Time:{" "}
                  {
                    item.time
                  }
                </p>

                <p>
                  Mode:{" "}
                  {
                    item.mode
                  }
                </p>

                <span
                  className={`status-badge ${
                    item.status ===
                    "Completed"
                      ? "status-green"
                      : item.status ===
                        "Cancelled"
                      ? "status-red"
                      : "status-blue"
                  }`}
                >
                  {
                    item.status
                  }
                </span>

                <div className="btn-group-custom">

                  <button
                    className="complete-btn"
                    onClick={() =>
                      updateStatus(
                        item.id,
                        "Completed"
                      )
                    }
                  >
                    Complete
                  </button>

                  <button
                    className="cancel-btn"
                    onClick={() =>
                      updateStatus(
                        item.id,
                        "Cancelled"
                      )
                    }
                  >
                    Cancel
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      removeInterview(
                        item.id
                      )
                    }
                  >
                    Delete
                  </button>

                </div>

              </div>
            )
          )}

        </div>

      </div>

    </div>
  );
}

export default InterviewPage;