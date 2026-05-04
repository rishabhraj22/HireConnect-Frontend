// src/pages/Analytics.jsx

import React from "react";
import "../styles/Analytics.css";

function Analytics() {
  const topCategories = [
    { name: "Software Development", value: 92 },
    { name: "Data Science", value: 76 },
    { name: "Digital Marketing", value: 64 },
    { name: "HR & Operations", value: 52 },
    { name: "Finance", value: 44 }
  ];

  return (
    <div className="analytics-page">

      <div className="analytics-hero">
        <p className="analytics-badge">
          Recruiter Insights
        </p>

        <h1>Hiring Analytics</h1>

        <p>
          Track growth, applications,
          conversions and hiring
          performance.
        </p>
      </div>

      {/* KPI */}
      <section>
        <h2>Overview Metrics</h2>

        <div className="stats-grid">

          <div className="stat-card blue">
            <p>Total Applicants</p>
            <h3>1,248</h3>
          </div>

          <div className="stat-card green">
            <p>Shortlisted</p>
            <h3>342</h3>
          </div>

          <div className="stat-card purple">
            <p>Interviews</p>
            <h3>128</h3>
          </div>

          <div className="stat-card gold">
            <p>Offers Released</p>
            <h3>46</h3>
          </div>

        </div>
      </section>

      {/* Conversion */}
      <section>
        <h2>Hiring Funnel</h2>

        <div className="stats-grid">

          <div className="stat-card cyan">
            <p>Application Rate</p>
            <h3>74%</h3>
          </div>

          <div className="stat-card pink">
            <p>Interview Rate</p>
            <h3>29%</h3>
          </div>

          <div className="stat-card red">
            <p>Offer Acceptance</p>
            <h3>81%</h3>
          </div>

        </div>
      </section>

      {/* Categories */}
      <section>
        <h2>Top Hiring Categories</h2>

        <div className="category-box">

          {topCategories.map(
            (item, index) => (
              <div
                className="category-item"
                key={index}
              >
                <div className="category-head">
                  <span>
                    {item.name}
                  </span>

                  <strong>
                    {item.value}%
                  </strong>
                </div>

                <div className="bar-bg">
                  <div
                    className="bar-fill"
                    style={{
                      width: `${item.value}%`
                    }}
                  ></div>
                </div>
              </div>
            )
          )}

        </div>
      </section>

    </div>
  );
}

export default Analytics;