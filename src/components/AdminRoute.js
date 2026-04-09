import React from "react";
import { Navigate } from "react-router-dom";

function AdminRoute({ children }) {
  const user = localStorage.getItem("user");
  const role = localStorage.getItem("role");

  if (!user) return <Navigate to="/login" />;
  if (role !== "ADMIN") return <Navigate to="/dashboard" />;

  return children;
}

export default AdminRoute;
