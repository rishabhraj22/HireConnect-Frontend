import React, { useEffect, useState } from "react";
import "../styles/ManageApplicants.css";

function ShortlistedCandidates() {
  const [list, setList] = useState([]);

  useEffect(() => {
    const saved =
      JSON.parse(localStorage.getItem("shortlistedCandidates")) || [];
    setList(saved);
  }, []);

  const removeCandidate = (id) => {
    const updated = list.filter((item) => item.id !== id);
    setList(updated);
    localStorage.setItem(
      "shortlistedCandidates",
      JSON.stringify(updated)
    );
  };

  return (
    <div className="manage-page">
      <h1>Shortlisted Candidates</h1>

      {list.length === 0 ? (
        <p>No shortlisted candidates yet.</p>
      ) : (
        <div className="applicants-grid">
          {list.map((item) => (
            <div className="applicant-card" key={item.id}>
              <h3>{item.name}</h3>
              <p>Email: {item.email}</p>
              <p>Skills: {item.skills}</p>

              <button
                className="reject-btn"
                onClick={() => removeCandidate(item.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ShortlistedCandidates;