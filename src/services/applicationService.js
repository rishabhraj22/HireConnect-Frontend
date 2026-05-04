import API from "./api";

/* Candidate */
export const applyJob = (data) =>
  API.post("/candidate/apply", data);

export const getCandidateApplications = (candidateId) =>
  API.get(`/candidate/applications/${candidateId}`);

export const withdrawApplication = (id) =>
  API.delete(`/candidate/application/withdraw/${id}`);

/* Recruiter */
export const getApplicantsByJob = (jobId) =>
  API.get(`/recruiter/applications/${jobId}`);

export const updateApplicationStatus = (id, status) =>
  API.put(`/recruiter/application/status/${id}?status=${status}`);

/* Aliases */
export const applyForJob = applyJob;
export const getApplicationsByCandidate =
  getCandidateApplications;