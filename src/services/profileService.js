import axios from "axios";

const BASE_URL = "http://localhost:8082/api/profiles";

export const getCandidateProfile = (id) =>
  axios.get(`${BASE_URL}/candidate/${id}`);

export const updateCandidateProfile = (id, data) =>
  axios.put(`${BASE_URL}/candidate/${id}`, data);

export const createCandidateProfile = (data) =>
  axios.post(`${BASE_URL}/candidate`, data);

export const getRecruiterProfile = (id) =>
  axios.get(`${BASE_URL}/recruiter/${id}`);

export const updateRecruiterProfile = (id, data) =>
  axios.put(`${BASE_URL}/recruiter/${id}`, data);

export const createRecruiterProfile = (data) =>
  axios.post(`${BASE_URL}/recruiter`, data);