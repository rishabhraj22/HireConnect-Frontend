import React, { useEffect, useState } from "react";
import "../styles/CandidateDashboard.css";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";

import { getDashboardData } from "../services/candidateService";
import { getApplicationsByCandidate } from "../services/api";

function CandidateDashboard() {

  const username =
    localStorage.getItem("email")?.split("@")[0] || "User";

  const userId = localStorage.getItem("userId");

  const [stats, setStats] = useState({
    applications: 0,
    interviews: 0,
    savedJobs: 0,
    profileStrength: 60
  });

  const [applications, setApplications] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();

    // ✅ Auto refresh (every 5 sec)
    const interval = setInterval(() => {
      loadDashboard();
    }, 5000);

    return () => clearInterval(interval);
  }, [userId]);

  const loadDashboard = async () => {
    try {
      setLoading(true);

      let dashboardStats = {
        applications: 0,
        interviews: 0,
        savedJobs: 0,
        profileStrength: 60
      };

      // Optional backend stats
      try {
        const res = await getDashboardData(userId);
        dashboardStats = res.data;
      } catch {
        console.warn("Using fallback stats");
      }

      // 🔥 REAL applications
      const appsRes = await getApplicationsByCandidate(userId);
      const apps = appsRes.data;

      setApplications(apps);

      const finalStats = {
        ...dashboardStats,
        applications: apps.length,
        interviews: apps.filter(a => a.status === "INTERVIEW").length
      };

      setStats(finalStats);

      setChartData([
        { name: "Applied", value: finalStats.applications },
        { name: "Interviews", value: finalStats.interviews }
      ]);

    } catch (err) {
      console.error("Dashboard load failed", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="candidate-page">

      <h1>Candidate Dashboard</h1>

      <p className="welcome-text">
        Welcome back, {username} 👋
      </p>

      {/* LOADING */}
      {loading && <p className="state-text">Loading dashboard...</p>}

      {/* STATS */}
      <div className="stats-grid">

        <div className="stat-card">
          <h2>{stats.applications}</h2>
          <p>Jobs Applied</p>
        </div>

        <div className="stat-card">
          <h2>{stats.interviews}</h2>
          <p>Interviews</p>
        </div>

        <div className="stat-card">
          <h2>{stats.savedJobs}</h2>
          <p>Saved Jobs</p>
        </div>

        <div className="stat-card">
          <h2>{stats.profileStrength}%</h2>
          <p>Profile Strength</p>
        </div>

      </div>

      {/* CHART */}
      <div className="chart-section">
        <h2>Activity Overview</h2>

        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={chartData}>
            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip />

            <Line
              type="monotone"
              dataKey="value"
              stroke="#38bdf8"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* LOWER GRID */}
      <div className="bottom-grid">

        {/* REAL APPLICATIONS */}
        <div className="panel">
          <h3>Recent Applications</h3>

          {applications.length === 0 ? (
            <p>No applications yet</p>
          ) : (
            <ul>
              {applications.slice(0, 5).map((app) => (
                <li key={app.applicationId}>
                  Job #{app.jobId}
                  <span className={`status ${app.status?.toLowerCase()}`}>
                    {app.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* RECOMMENDED JOBS (keep simple for now) */}
        <div className="panel">
          <h3>Recommended Jobs</h3>
          <ul>
            <li>React Developer</li>
            <li>Java Backend Engineer</li>
            <li>Full Stack Developer</li>
          </ul>
        </div>

      </div>

    </div>
  );
}

export default CandidateDashboard;