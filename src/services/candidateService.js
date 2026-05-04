import API from "./api";

export const getDashboardData = (userId) =>
  API.get(`/candidate/dashboard/${userId}`);