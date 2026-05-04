// src/pages/AdminSecurity.jsx

import React from "react";
import "../styles/AdminSecurity.css";

function AdminSecurity() {
  return (
    <div className="security-page">

      <h1 className="security-title">Security Center</h1>
      <p className="security-subtitle">
        Audits, suspensions and platform controls.
      </p>

      {/* Stats */}
      <div className="security-stats">

        <div className="security-stat">
          <h2>18</h2>
          <p>Suspended Accounts</p>
        </div>

        <div className="security-stat">
          <h2>0</h2>
          <p>Critical Threats</p>
        </div>

        <div className="security-stat">
          <h2>99.9%</h2>
          <p>System Uptime</p>
        </div>

      </div>

      {/* Controls */}
      <div className="security-controls">

        <div className="control-card">
          <h3>Auto Suspend Suspicious Users</h3>
          <label className="switch">
            <input type="checkbox" defaultChecked />
            <span className="slider"></span>
          </label>
        </div>

        <div className="control-card">
          <h3>Enable Login Alerts</h3>
          <label className="switch">
            <input type="checkbox" defaultChecked />
            <span className="slider"></span>
          </label>
        </div>

      </div>

      {/* Logs */}
      <div className="security-logs">

        <h2>Recent Activity</h2>

        <div className="log-item">
          Suspicious login detected - User ID 102
        </div>

        <div className="log-item">
          Account suspended - Recruiter ID 45
        </div>

      </div>

    </div>
  );
}

export default AdminSecurity;