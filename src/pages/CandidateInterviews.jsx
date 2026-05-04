import { useEffect, useState } from "react";
import {
  getAllInterviews,
  updateInterview
} from "../services/interviewService";

import "../styles/InterviewPage.css";

function CandidateInterviews() {
  const [interviews, setInterviews] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const res = await getAllInterviews();
    setInterviews(res.data);
  };

  const confirmInterview = async (item) => {
    await updateInterview(item.id, {
      ...item,
      status: "Confirmed"
    });

    loadData();
  };

  const requestReschedule = async (item) => {
    await updateInterview(item.id, {
      ...item,
      status: "Reschedule Requested"
    });

    loadData();
  };

  return (
    <div className="interview-page">
      <div className="interview-container">

        <h1 className="interview-title">
          Candidate Interview Dashboard
        </h1>

        <div className="interview-list">

          {interviews.map((item) => (
            <div className="interview-card" key={item.id}>

              <h3>🏢 {item.companyName}</h3>

              <p><strong>Type:</strong> {item.interviewType}</p>
              <p><strong>Mode:</strong> {item.mode}</p>
              <p><strong>Location:</strong> {item.location}</p>
              <p><strong>Date:</strong> {item.scheduledDateTime}</p>

              <p>
                <strong>Meeting:</strong>{" "}
                <a
                  href={item.meetingLink}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "#00c6ff" }}
                >
                  Join Link
                </a>
              </p>

              <p><strong>Notes:</strong> {item.notes || "No notes"}</p>

              <span className="status-badge">
                {item.status}
              </span>

              <div className="btn-group-custom">

                <button
                  className="complete-btn"
                  onClick={() => confirmInterview(item)}
                >
                  Confirm
                </button>

                <button
                  className="cancel-btn"
                  onClick={() => requestReschedule(item)}
                >
                  Request Reschedule
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

export default CandidateInterviews;