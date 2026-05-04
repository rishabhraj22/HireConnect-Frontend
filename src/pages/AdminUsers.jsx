import React, { useEffect, useState } from "react";
import "../styles/AdminUsers.css";
import { getAllUsers, deleteUser } from "../services/adminService";
import { toast } from "react-toastify";

function AdminUsers() {

  const [users, setUsers] = useState([]);

  const loadUsers = async () => {
    try {
      const res = await getAllUsers();
      setUsers(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load users");
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteUser(id);
      toast.success("User deleted");
      loadUsers();
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="users-page">

      <div className="users-header">
        <h1>Manage Users</h1>
      </div>

      <div className="users-grid">

        {users.map((user) => (
          <div className="user-card" key={user.id}>

            <div className="user-top">
              <div className="avatar">
                {user.name?.charAt(0)}
              </div>

              <div>
                <h3>{user.name}</h3>
                <p className="email">{user.email}</p>
              </div>
            </div>

            <div className="user-meta">
              <span className="role">{user.role}</span>
              <span className="status active">Active</span>
            </div>

            <div className="actions">
              <button className="view">View</button>
              <button className="edit">Edit</button>
              <button
                className="delete"
                onClick={() => handleDelete(user.id)}
              >
                Delete
              </button>
            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default AdminUsers;