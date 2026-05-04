// src/pages/RecruiterProfile.jsx

import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import "../styles/RecruiterProfile.css";

function RecruiterProfile() {
  const [profile, setProfile] = useState({
    companyName: "",
    recruiterName: "",
    email: "",
    phone: "",
    industry: "",
    website: "",
    location: "",
    about: ""
  });

  useEffect(() => {
    const saved =
      JSON.parse(
        localStorage.getItem(
          "recruiterProfile"
        )
      ) || {};

    setProfile({
      companyName:
        saved.companyName || "",
      recruiterName:
        saved.recruiterName || "",
      email:
        localStorage.getItem(
          "email"
        ) || "",
      phone:
        saved.phone || "",
      industry:
        saved.industry || "",
      website:
        saved.website || "",
      location:
        saved.location || "",
      about:
        saved.about || ""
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
      "recruiterProfile",
      JSON.stringify(profile)
    );

    toast.success(
      "Recruiter profile updated!"
    );
  };

  return (
    <div className="recruiter-page">

      <div className="recruiter-card">

        <p className="recruiter-badge">
          Recruiter Profile
        </p>

        <h1 className="recruiter-title">
          Build Employer Brand
        </h1>

        <p className="recruiter-subtitle">
          Manage company identity and
          attract top candidates.
        </p>

        <input
          className="recruiter-input"
          name="companyName"
          placeholder="Company Name"
          value={profile.companyName}
          onChange={handleChange}
        />

        <input
          className="recruiter-input"
          name="recruiterName"
          placeholder="Recruiter Name"
          value={profile.recruiterName}
          onChange={handleChange}
        />

        <input
          className="recruiter-input"
          name="email"
          placeholder="Email"
          value={profile.email}
          onChange={handleChange}
        />

        <input
          className="recruiter-input"
          name="phone"
          placeholder="Phone Number"
          value={profile.phone}
          onChange={handleChange}
        />

        <input
          className="recruiter-input"
          name="industry"
          placeholder="Industry"
          value={profile.industry}
          onChange={handleChange}
        />

        <input
          className="recruiter-input"
          name="website"
          placeholder="Website"
          value={profile.website}
          onChange={handleChange}
        />

        <input
          className="recruiter-input"
          name="location"
          placeholder="Location"
          value={profile.location}
          onChange={handleChange}
        />

        <textarea
          className="recruiter-input recruiter-textarea"
          name="about"
          placeholder="About Company"
          value={profile.about}
          onChange={handleChange}
        />

        <button
          className="recruiter-btn"
          onClick={handleSave}
        >
          Save Profile
        </button>

      </div>

    </div>
  );
}

export default RecruiterProfile;