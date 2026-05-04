import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8089",
  headers: {
    "Content-Type": "application/json",
  },
});

/* Auto Token */
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/* AUTH */
export const loginUser = (data) =>
  API.post("/auth/login", data);

export const registerUser = (data) =>
  API.post("/auth/register", data);

/* CANDIDATE */
export const getAllJobs = () =>
  API.get("/candidate/jobs");

export const getJobById = (id) =>
  API.get(`/candidate/job/${id}`);

export const applyJob = (data) =>
  API.post("/candidate/apply", data);

export const applyForJob = applyJob;

export const myApplications = (candidateId) =>
  API.get(`/candidate/applications/${candidateId}`);

export const getApplicationsByCandidate = myApplications;

/* RECRUITER */
export const postJob = (data) =>
  API.post("/recruiter/job/post", data);

export const myJobs = (id) =>
  API.get(`/recruiter/jobs/${id}`);

export const getJobsByRecruiter = myJobs;

export const recruiterAnalytics = (id) =>
  API.get(`/recruiter/analytics/${id}`);

/* ADMIN */
export const adminAnalytics = () =>
  API.get("/admin/analytics");

export default API;