import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menu = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Patients", path: "/patients" },
    { name: "Appointments", path: "/appointment" },
    { name: "Doctors", path: "/doctor" }
  ];

  return (
    <div style={sidebarStyle}>

      <h2 style={title}>🏥 Hospital Panel</h2>

      {menu.map((item) => (
        <button
          key={item.name}
          onClick={() => navigate(item.path)}
          style={{
            ...btn,
            background:
              location.pathname === item.path ? "#3b82f6" : "#334155"
          }}
        >
          {item.name}
        </button>
      ))}

    </div>
  );
};

export default Sidebar;

/* ================= STYLES ================= */

const sidebarStyle = {
  width: "230px",
  height: "100vh",
  background: "#1e293b",
  padding: "20px",
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  borderRight: "1px solid #334155"
};

const title = {
  color: "#fff",
  marginBottom: "20px",
  textAlign: "center"
};

const btn = {
  padding: "10px",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  textAlign: "left",
  transition: "0.2s"
};