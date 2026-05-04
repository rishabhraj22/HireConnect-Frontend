// src/pages/AdminSubscriptions.jsx

import React from "react";
import "../styles/AdminSubscriptions.css";

function AdminSubscriptions() {
  return (
    <div className="subs-page">

      <h1 className="subs-title">Subscriptions</h1>
      <p className="subs-subtitle">
        Track recruiter plans and premium upgrades.
      </p>

      {/* Stats */}
      <div className="subs-stats">

        <div className="subs-stat">
          <h2>₹8.2L</h2>
          <p>Revenue</p>
        </div>

        <div className="subs-stat">
          <h2>310+</h2>
          <p>Premium Recruiters</p>
        </div>

        <div className="subs-stat">
          <h2>74%</h2>
          <p>Renewal Rate</p>
        </div>

      </div>

      {/* Plans */}
      <div className="plans-grid">

        <div className="plan-card">
          <h2>Basic</h2>
          <p className="price">Free</p>

          <ul>
            <li>Post up to 3 jobs</li>
            <li>Basic analytics</li>
            <li>Email support</li>
          </ul>

          <button className="plan-btn">Active</button>
        </div>

        <div className="plan-card popular">
          <span className="badge">Most Popular</span>
          <h2>Pro</h2>
          <p className="price">₹999 / month</p>

          <ul>
            <li>Unlimited job posts</li>
            <li>Advanced analytics</li>
            <li>Priority support</li>
          </ul>

          <button className="plan-btn upgrade">Upgrade</button>
        </div>

        <div className="plan-card">
          <h2>Enterprise</h2>
          <p className="price">Custom</p>

          <ul>
            <li>Dedicated account manager</li>
            <li>Full analytics suite</li>
            <li>Custom integrations</li>
          </ul>

          <button className="plan-btn">Contact</button>
        </div>

      </div>

    </div>
  );
}

export default AdminSubscriptions;