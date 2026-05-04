import axios from "axios";

const BASE_URL = "http://localhost:8086/notifications";

export const getNotifications = (userId) =>
  axios.get(`${BASE_URL}/user/${userId}`);

export const getUnreadCount = (userId) =>
  axios.get(`${BASE_URL}/unread/${userId}`);

export const markAsRead = (id) =>
  axios.put(`${BASE_URL}/read/${id}`);