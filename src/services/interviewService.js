import axios from "axios";

const BASE_URL = "http://localhost:8085/api/interviews";

export const getAllInterviews = () => axios.get(BASE_URL);

export const createInterview = (data) => axios.post(BASE_URL, data);

export const deleteInterview = (id) =>
  axios.delete(`${BASE_URL}/${id}`);

export const updateInterview = (id, data) =>
  axios.put(`${BASE_URL}/${id}`, data);