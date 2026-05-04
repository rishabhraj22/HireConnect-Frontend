import API from "./api";

/* GET ALL USERS */
export const getAllUsers = () =>
  API.get("/admin/users");

/* DELETE USER */
export const deleteUser = (id) =>
  API.delete(`/admin/user/${id}`);