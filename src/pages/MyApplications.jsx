// src/pages/MyApplications.jsx

import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

/* ✅ Use updated centralized API */
import { myApplications } from "../services/api";
import { withdrawApplication } from "../services/applicationService";

import "../styles/MyApplications.css";

function MyApplications() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  const candidateId =
    localStorage.getItem("userId") || 1;

  const loadApplications = async () => {
    try {
      setLoading(true);

      const res = await myApplications(candidateId);

      setApps(res.data || []);
    } catch (error) {
      console.error(error);
      setApps([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApplications();
  }, []);

  const handleWithdraw = async (id) => {
    try {
      await withdrawApplication(id);

      toast.success(
        "Application withdrawn"
      );

      loadApplications();
    } catch (error) {
      console.error(error);

      toast.error(
        "Withdraw failed"
      );
    }
  };

  const statusClass = (status) => {
    if (!status) return "";

    const s = status.toLowerCase();

    if (s.includes("short"))
      return "shortlisted";

    if (s.includes("reject"))
      return "rejected";

    if (s.includes("offer"))
      return "offered";

    return "applied";
  };

  return (
    <div className="myapps-page">

      <h1 className="myapps-title">
        My Applications
      </h1>

      {loading ? (
        <p className="empty-text">
          Loading applications...
        </p>
      ) : apps.length === 0 ? (
        <p className="empty-text">
          No applications found.
        </p>
      ) : (
        <div className="apps-container">

          {apps.map((app) => (
            <div
              className="app-card"
              key={app.applicationId}
            >
              <h3>
                Job ID: {app.jobId}
              </h3>

              <p>
                Application ID:
                {" "}
                {app.applicationId}
              </p>

              <p>
                Applied On:
                {" "}
                {app.appliedDate ||
                  "Recently"}
              </p>

              <p>
                Status:
                {" "}
                <span
                  className={`status ${statusClass(
                    app.status
                  )}`}
                >
                  {app.status}
                </span>
              </p>

              <button
                className="withdraw-btn"
                onClick={() =>
                  handleWithdraw(
                    app.applicationId
                  )
                }
              >
                Withdraw
              </button>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default MyApplications;