import React from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const cards = [
    { title: "Patients", path: "/patients", count: "120+" },
    { title: "Appointments", path: "/appointment", count: "80+" },
    { title: "Doctors", path: "/doctor", count: "25+" }
  ];

  return (
    <div style={container}>

      <h1 style={heading}>Dashboard 🏥</h1>
      <p style={subText}>Welcome to Hospital Management Panel</p>

      <div style={grid}>
        {cards.map((item) => (
          <div
            key={item.title}
            style={card}
            onClick={() => navigate(item.path)}
          >
            <h2>{item.count}</h2>
            <p>{item.title}</p>
          </div>
        ))}
      </div>

      {/* EXTRA SECTION */}
      <div style={infoBox}>
        <h3>📊 System Overview</h3>
        <p>Total Patients: 120</p>
        <p>Today's Appointments: 15</p>
        <p>Available Doctors: 10</p>
      </div>

    </div>
  );
};

export default Dashboard;

/* ================= STYLES ================= */

const container = {
  color: "#fff"
};

const heading = {
  fontSize: "28px",
  fontWeight: "bold"
};

const subText = {
  marginBottom: "20px",
  opacity: 0.7
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
  gap: "20px",
  marginTop: "20px"
};

const card = {
  background: "linear-gradient(135deg, #3b82f6, #06b6d4)",
  padding: "25px",
  borderRadius: "12px",
  cursor: "pointer",
  textAlign: "center",
  transition: "0.3s",
  boxShadow: "0 8px 20px rgba(0,0,0,0.3)"
};

const infoBox = {
  marginTop: "30px",
  background: "#1e293b",
  padding: "20px",
  borderRadius: "10px"
};