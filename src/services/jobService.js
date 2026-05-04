import axios from "axios";

const BASE_URL = "http://localhost:8083";

/* Main APIs */
export const getAllJobs = () =>
  axios.get(`${BASE_URL}/jobs/all`);

export const addJob = (jobData) =>
  axios.post(`${BASE_URL}/jobs/add`, jobData);

export const searchByTitle = (title) =>
  axios.get(`${BASE_URL}/jobs/search/${title}`);

export const getByPostedBy = (id) =>
  axios.get(`${BASE_URL}/jobs/postedBy/${id}`);

export const deleteJob = (id) =>
  axios.delete(`${BASE_URL}/jobs/delete/${id}`);

export const updateJob = (id, jobData) =>
  axios.put(`${BASE_URL}/jobs/update/${id}`, jobData);

export const getByLocation = (location) =>
  axios.get(`${BASE_URL}/jobs/location/${location}`);

export const getByCategory = (category) =>
  axios.get(`${BASE_URL}/jobs/category/${category}`);

export const getJobById = (id) =>
  axios.get(`${BASE_URL}/jobs/${id}`);

/* Aliases for old/new components */
export const getJobsByRecruiter = getByPostedBy;

export const postJob = addJob;