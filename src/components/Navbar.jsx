import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaUserCircle, FaBars, FaTimes } from "react-icons/fa";
import "../styles/Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const email = localStorage.getItem("email") || "Guest";
  const username = email.split("@")[0];

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const closeMenu = () => setMenuOpen(false);

  const isLoggedIn = !!token;

  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="logo" onClick={() => navigate("/")}>
        HireConnect
      </div>

      {/* Hamburger */}
      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

      {/* Menu */}
      <div className={`nav-links ${menuOpen ? "show-menu" : ""}`}>

        {/* Common */}
        <NavLink to="/" onClick={closeMenu}>Home</NavLink>
        <NavLink to="/jobs" onClick={closeMenu}>Jobs</NavLink>

        {/* Not Logged In */}
        {!isLoggedIn && (
          <>
            <NavLink to="/login" onClick={closeMenu}>Login</NavLink>
            <NavLink to="/register" onClick={closeMenu}>Register</NavLink>
          </>
        )}

        {/* Candidate */}
        {role === "CANDIDATE" && (
          <>
            <NavLink to="/candidate-dashboard" onClick={closeMenu}>
              Dashboard
            </NavLink>

            <NavLink to="/applied-jobs" onClick={closeMenu}>
              Applications
            </NavLink>

            <NavLink to="/bookmarks" onClick={closeMenu}>
              Saved
            </NavLink>

            <NavLink to="/candidate-profile" onClick={closeMenu}>
              Profile
            </NavLink>
          </>
        )}

        {/* Recruiter */}
        {role === "RECRUITER" && (
          <>
            <NavLink to="/recruiter-dashboard" onClick={closeMenu}>
              Dashboard
            </NavLink>

            <NavLink to="/post-job" onClick={closeMenu}>
              Post Job
            </NavLink>

            <NavLink to="/my-jobs" onClick={closeMenu}>
              My Jobs
            </NavLink>

            <NavLink to="/analytics" onClick={closeMenu}>
              Analytics
            </NavLink>

            <NavLink to="/subscriptions" onClick={closeMenu}>
              Plans
            </NavLink>
          </>
        )}

        {/* Admin */}
        {role === "ADMIN" && (
          <>
            <NavLink to="/admin-dashboard" onClick={closeMenu}>
              Dashboard
            </NavLink>

            <NavLink to="/admin-users" onClick={closeMenu}>
              Users
            </NavLink>

            <NavLink to="/admin-reports" onClick={closeMenu}>
              Reports
            </NavLink>
          </>
        )}

        {/* Right Section */}
        {isLoggedIn && (
          <div className="nav-right-section">

            <div className="nav-user">
              <FaUserCircle />
              <span>{username}</span>
            </div>

            <button className="logout-btn" onClick={logout}>
              Logout
            </button>

          </div>
        )}

      </div>
    </nav>
  );
}

export default Navbar;