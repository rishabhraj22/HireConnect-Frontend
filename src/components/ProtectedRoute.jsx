import React from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, allowedRoles }) {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(userRole)) {

    if (userRole === "ADMIN") {
      return <Navigate to="/admin-dashboard" replace />;
    }

    if (userRole === "RECRUITER") {
      return <Navigate to="/recruiter-dashboard" replace />;
    }

    return <Navigate to="/candidate-dashboard" replace />;
  }

  return children;
}

export default ProtectedRoute;