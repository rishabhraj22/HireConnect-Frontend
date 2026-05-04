// src/pages/AdminReports.jsx

import React from "react";
import "../styles/AdminReports.css";

function AdminReports() {
  return (
    <div className="reports-page">

      <h1 className="reports-title">Reports</h1>
      <p className="reports-subtitle">
        Monthly summaries and export center.
      </p>

      {/* Stats */}
      <div className="reports-stats">

        <div className="reports-stat">
          <h2>12</h2>
          <p>Monthly Reports</p>
        </div>

        <div className="reports-stat">
          <h2>Q1</h2>
          <p>Quarterly Review Ready</p>
        </div>

        <div className="reports-stat">
          <h2>CSV / PDF</h2>
          <p>Export Formats</p>
        </div>

      </div>

      {/* Reports List */}
      <div className="reports-list">

        <div className="report-card">
          <div>
            <h3>January Hiring Report</h3>
            <p>Generated on: 01 Feb 2026</p>
          </div>

          <div className="report-actions">
            <button className="download">Download CSV</button>
            <button className="download alt">Download PDF</button>
          </div>
        </div>

        <div className="report-card">
          <div>
            <h3>February Hiring Report</h3>
            <p>Generated on: 01 Mar 2026</p>
          </div>

          <div className="report-actions">
            <button className="download">Download CSV</button>
            <button className="download alt">Download PDF</button>
          </div>
        </div>

      </div>

    </div>
  );
}

export default AdminReports;