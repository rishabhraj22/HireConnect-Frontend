import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();

  const modules = [
    {
      title: "Manage Users",
      desc: "Monitor candidates, recruiters and access controls.",
      route: "/admin/users"
    },
    {
      title: "Job Monitoring",
      desc: "Review all active jobs and flagged listings.",
      route: "/admin/jobs"
    },
    {
      title: "Subscriptions",
      desc: "Track recruiter plans and premium upgrades.",
      route: "/admin/subscriptions"
    },
    {
      title: "Analytics",
      desc: "Platform growth, hiring trends and conversion data.",
      route: "/admin/analytics"
    },
    {
      title: "Reports",
      desc: "Export performance reports and monthly summaries.",
      route: "/admin/reports"
    },
    {
      title: "Security",
      desc: "User suspensions, audits and platform controls.",
      route: "/admin/security"
    }
  ];

  return (
    <div className="admin-page">

      <h1>Admin Control Center</h1>

      <p className="admin-subtitle">
        Manage the entire HireConnect ecosystem.
      </p>

      {/* KPI */}
      <div className="admin-stats">

        <div className="stat-box">
          <h2>14K+</h2>
          <p>Total Users</p>
        </div>

        <div className="stat-box">
          <h2>2.8K+</h2>
          <p>Live Jobs</p>
        </div>

        <div className="stat-box">
          <h2>620+</h2>
          <p>Recruiters</p>
        </div>

        <div className="stat-box">
          <h2>₹8.2L</h2>
          <p>Revenue</p>
        </div>

      </div>

      {/* Main Modules */}
      <div className="admin-grid">

        {modules.map((item, index) => (
          <div
            key={index}
            className="admin-card clickable-card"
            onClick={() => navigate(item.route)}
          >
            <h2>{item.title}</h2>
            <p>{item.desc}</p>
          </div>
        ))}

      </div>

    </div>
  );
}

export default AdminDashboard;