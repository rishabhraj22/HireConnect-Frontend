// src/pages/CandidateProfile.jsx

import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import "../styles/CandidateProfile.css";

function CandidateProfile() {
  const [profile, setProfile] = useState({
    fullName: "",
    email: "",
    phone: "",
    skills: "",
    experience: "",
    location: "",
    resume: ""
  });

  useEffect(() => {
    const saved =
      JSON.parse(
        localStorage.getItem(
          "candidateProfile"
        )
      ) || {};

    setProfile({
      fullName:
        saved.fullName || "",
      email:
        localStorage.getItem(
          "email"
        ) || "",
      phone:
        saved.phone || "",
      skills:
        saved.skills || "",
      experience:
        saved.experience || "",
      location:
        saved.location || "",
      resume:
        saved.resume || ""
    });
  }, []);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]:
        e.target.value
    });
  };

  const handleSave = () => {
    localStorage.setItem(
      "candidateProfile",
      JSON.stringify(profile)
    );

    toast.success(
      "Profile updated!"
    );
  };

  return (
    <div className="profile-page">

      <div className="profile-card">

        <p className="profile-badge">
          Candidate Profile
        </p>

        <h1 className="profile-title">
          Build Your Career Identity
        </h1>

        <p className="profile-subtitle">
          Keep your profile updated for
          better job opportunities.
        </p>

        <input
          className="profile-input"
          name="fullName"
          placeholder="Full Name"
          value={profile.fullName}
          onChange={handleChange}
        />

        <input
          className="profile-input"
          name="email"
          placeholder="Email"
          value={profile.email}
          onChange={handleChange}
        />

        <input
          className="profile-input"
          name="phone"
          placeholder="Phone Number"
          value={profile.phone}
          onChange={handleChange}
        />

        <input
          className="profile-input"
          name="skills"
          placeholder="Skills (Java, React...)"
          value={profile.skills}
          onChange={handleChange}
        />

        <input
          className="profile-input"
          name="experience"
          placeholder="Experience"
          value={profile.experience}
          onChange={handleChange}
        />

        <input
          className="profile-input"
          name="location"
          placeholder="Location"
          value={profile.location}
          onChange={handleChange}
        />

        <input
          className="profile-input"
          name="resume"
          placeholder="Resume Link"
          value={profile.resume}
          onChange={handleChange}
        />

        <button
          className="profile-btn"
          onClick={handleSave}
        >
          Save Profile
        </button>

      </div>

    </div>
  );
}

export default CandidateProfile;