import React from "react";
import { Navigate, useLocation } from "react-router-dom";

const ProtectedRoute = ({ children, roles = [] }) => {
  const location = useLocation();

  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role"); // optional future use

  // 🔴 Not logged in
  if (!token) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // 🔴 Role check (optional feature)
  if (roles.length > 0 && !roles.includes(userRole)) {
    return (
      <div style={styles.container}>
        <h2>🚫 Access Denied</h2>
        <p>You don't have permission to access this page.</p>
      </div>
    );
  }

  // 🟢 Allowed
  return children;
};

export default ProtectedRoute;

/* styles */
const styles = {
  container: {
    color: "#fff",
    textAlign: "center",
    marginTop: "50px",
    padding: "20px"
  }
};