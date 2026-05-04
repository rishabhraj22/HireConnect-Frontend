import { useNavigate } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const isLoggedIn = !!token;

  return (
    <div className="home-container">

      {/* HERO */}
      <section className="hero-section">
        <div className="hero-content">

          <p className="hero-badge">🚀 India’s Smart Hiring Platform</p>

          <h1>
            Find Dream Jobs. <br />
            Hire Top Talent.
          </h1>

          <p className="hero-subtitle">
            HireConnect helps candidates grow faster and recruiters hire smarter
            using modern workflows, analytics and seamless hiring tools.
          </p>

          {/* HERO BUTTONS */}
          <div className="hero-buttons">

            {!isLoggedIn ? (
              <>
                <button
                  className="primary-btn"
                  onClick={() => navigate("/login")}
                >
                  Get Started
                </button>

                <button
                  className="secondary-btn"
                  onClick={() => navigate("/register")}
                >
                  Create Account
                </button>
              </>
            ) : (
              <button
                className="primary-btn"
                onClick={() =>
                  role === "RECRUITER"
                    ? navigate("/recruiter-dashboard")
                    : navigate("/candidate-dashboard")
                }
              >
                Go to Dashboard
              </button>
            )}

          </div>

          {/* STATS */}
          <div className="stats-row">
            <div className="stat-box">
              <h2>10K+</h2>
              <p>Jobs Posted</p>
            </div>

            <div className="stat-box">
              <h2>5K+</h2>
              <p>Companies</p>
            </div>

            <div className="stat-box">
              <h2>25K+</h2>
              <p>Active Candidates</p>
            </div>
          </div>

        </div>
      </section>

      {/* FEATURES */}
      <section className="features-section">

        <h2>Why Choose HireConnect?</h2>
        <p className="feature-subtitle">
          Built for modern hiring teams and ambitious job seekers.
        </p>

        <div className="feature-grid">

          <div className="feature-card">
            <h3>🎯 Smart Matching</h3>
            <p>
              Discover relevant jobs by skills, location and experience.
            </p>
          </div>

          <div className="feature-card">
            <h3>⚡ Faster Hiring</h3>
            <p>
              Manage applicants, shortlist talent and schedule interviews.
            </p>
          </div>

          <div className="feature-card">
            <h3>📊 Real Analytics</h3>
            <p>
              Recruiters track hiring funnel, growth and conversions.
            </p>
          </div>

        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta-section">

        {/* Candidate */}
        <div
          className={`cta-card ${
            role === "RECRUITER" ? "secondary" : ""
          }`}
        >
          <h3>For Candidates</h3>
          <p>Apply to top companies and grow your career faster.</p>

          <button
            className="primary-btn"
            onClick={() => navigate("/jobs")}
          >
            Browse Jobs
          </button>
        </div>

        {/* Recruiter */}
        <div
          className={`cta-card premium ${
            role === "CANDIDATE" ? "secondary" : ""
          }`}
        >
          <h3>For Recruiters</h3>
          <p>Post jobs and hire top candidates faster than ever.</p>

          {!isLoggedIn ? (
            <button
              className="secondary-btn"
              onClick={() => navigate("/login")}
            >
              Start Hiring
            </button>
          ) : role === "RECRUITER" ? (
            <button
              className="secondary-btn"
              onClick={() => navigate("/post-job")}
            >
              Post Job
            </button>
          ) : (
            <button
              className="secondary-btn"
              onClick={() => navigate("/jobs")}
            >
              Explore Jobs
            </button>
          )}
        </div>

      </section>

      {/* FOOTER */}
      <section className="footer-section">
        © 2026 HireConnect • Build Careers • Build Teams
      </section>

    </div>
  );
}

export default Home;