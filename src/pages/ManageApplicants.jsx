// src/pages/ManageApplicants.jsx

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import "../styles/ManageApplicants.css";

import {
  getApplicantsByJob,
  updateApplicationStatus
} from "../services/applicationService";

function ManageApplicants() {
  const { jobId } = useParams();
  const [apps, setApps] = useState([]);

  async function loadApplicants() {
    try {
      const res = await getApplicantsByJob(jobId);
      setApps(res.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load applicants");
    }
  }

  useEffect(() => {
    loadApplicants();
  }, []);

  async function changeStatus(id, status) {
    try {
      await updateApplicationStatus(id, status);

      if (status === "Shortlisted") {
        const selected = apps.find(
          (item) => item.applicationId === id
        );

        if (selected) {
          let saved =
            JSON.parse(
              localStorage.getItem(
                "shortlistedCandidates"
              )
            ) || [];

          const alreadyExists = saved.find(
            (item) => item.id === id
          );

          if (!alreadyExists) {
            saved.push({
              id: id,
              name:
                "Candidate " +
                selected.candidateId,
              email:
                "candidate" +
                selected.candidateId +
                "@mail.com",
              skills:
                "Java, React, SQL"
            });

            localStorage.setItem(
              "shortlistedCandidates",
              JSON.stringify(saved)
            );
          }
        }

        toast.success("Candidate shortlisted!");
      } else {
        toast.success("Status updated!");
      }

      loadApplicants();
    } catch (error) {
      console.error(error);
      toast.error("Failed to update status");
    }
  }

  return (
    <div className="manage-page">
      <h1 className="manage-title">
        Applicants for Job {jobId}
      </h1>

      <div className="applicant-list">
        {apps.length === 0 ? (
          <p>No applicants found.</p>
        ) : (
          apps.map((app) => (
            <div
              className="applicant-card"
              key={app.applicationId}
            >
              <h3>
                Candidate ID: {app.candidateId}
              </h3>

              <p>
                Application ID:{" "}
                {app.applicationId}
              </p>

              <p>
                Status:{" "}
                <span className="status-label">
                  {app.status}
                </span>
              </p>

              <select
                className="status-select"
                onChange={(e) =>
                  changeStatus(
                    app.applicationId,
                    e.target.value
                  )
                }
                defaultValue=""
              >
                <option value="">
                  Change Status
                </option>

                <option value="Shortlisted">
                  Shortlisted
                </option>

                <option value="Interview Scheduled">
                  Interview Scheduled
                </option>

                <option value="Offered">
                  Offered
                </option>

                <option value="Rejected">
                  Rejected
                </option>
              </select>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ManageApplicants;