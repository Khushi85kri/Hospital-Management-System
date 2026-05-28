import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div style={container}>

      {/* 🔷 HERO */}
      <div style={hero}>
        <div>
          <h1 style={title}>
            Hospital Management System 🏥
          </h1>

          <p style={subtitle}>
            Smart healthcare with modern technology & expert doctors.
          </p>

          <button
            onClick={() => navigate("/appointment")}
            style={primaryBtn}
          >
            Book Appointment
          </button>
        </div>

        <img
          src="https://cdn3d.iconscout.com/3d/premium/thumb/doctor-3d-illustration-download-in-png-blend-fbx-gltf-file-formats--medical-healthcare-avatar-pack-people-illustrations-3783187.png"
          alt="doctor"
          style={heroImg}
        />
      </div>

      {/* 🔷 STATS */}
      <div style={grid}>
        {stats.map((item) => (
          <div key={item.title} style={card}>
            <h2>{item.value}</h2>
            <p>{item.title}</p>
          </div>
        ))}
      </div>

      {/* 🔷 QUICK ACTIONS */}
      <h2 style={sectionTitle}>Quick Actions</h2>

      <div style={grid}>
        <ActionCard title="Patients" onClick={() => navigate("/patients")} />
        <ActionCard title="Doctors" onClick={() => navigate("/doctor")} />
        <ActionCard title="Appointments" onClick={() => navigate("/appointment")} />
      </div>

      {/* 🔷 SERVICES */}
      <h2 style={sectionTitle}>Our Services</h2>

      <div style={grid}>
        {services.map((service) => (
          <div key={service} style={card}>
            {service}
          </div>
        ))}
      </div>

      {/* 🔷 TOP DOCTORS */}
      <h2 style={sectionTitle}>Top Doctors</h2>

      <div style={grid}>
        {["Dr. Sharma", "Dr. Khan", "Dr. Singh"].map((doc) => (
          <div key={doc} style={card}>
            <img
              src="https://cdn3d.iconscout.com/3d/premium/thumb/doctor-3d-icon-download-in-png-blend-fbx-gltf-file-formats--medical-avatar-healthcare-pack-people-icons-5528591.png"
              alt="doctor"
              style={doctorImg}
            />
            <p>{doc}</p>
            <small>Specialist</small>
          </div>
        ))}
      </div>

      {/* 🔷 CTA */}
      <div style={cta}>
        <h2>Need Medical Help?</h2>
        <p>Contact our experts & book appointment now</p>

        <button
          onClick={() => navigate("/appointment")}
          style={primaryBtn}
        >
          Get Started
        </button>
      </div>

    </div>
  );
};

/* 🔥 REUSABLE COMPONENT */
const ActionCard = ({ title, onClick }) => (
  <div style={actionCard} onClick={onClick}>
    <p>{title}</p>
  </div>
);

/* 📊 DATA */
const stats = [
  { title: "Patients", value: "1200+" },
  { title: "Doctors", value: "75+" },
  { title: "Appointments", value: "300+" },
  { title: "Departments", value: "15+" }
];

const services = [
  "Emergency Care 🚑",
  "Lab Testing 🧪",
  "Pharmacy 💊",
  "Surgery 🏥"
];

/* 🎨 STYLES */

const container = {
  color: "#fff",
  padding: "20px"
};

const hero = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  background: "linear-gradient(135deg, #3b82f6, #06b6d4)",
  padding: "40px",
  borderRadius: "16px",
  marginBottom: "30px"
};

const title = {
  fontSize: "32px",
  fontWeight: "bold"
};

const subtitle = {
  marginTop: "10px",
  opacity: 0.9
};

const heroImg = {
  width: "200px"
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
  gap: "20px",
  marginBottom: "30px"
};

const card = {
  background: "rgba(255,255,255,0.1)",
  backdropFilter: "blur(10px)",
  padding: "20px",
  borderRadius: "16px",
  textAlign: "center"
};

const actionCard = {
  ...card,
  cursor: "pointer",
  transition: "0.3s"
};

const sectionTitle = {
  marginBottom: "10px"
};

const primaryBtn = {
  marginTop: "15px",
  padding: "10px 20px",
  background: "#fff",
  color: "#000",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold"
};

const doctorImg = {
  width: "60px",
  marginBottom: "10px"
};

const cta = {
  background: "#1e293b",
  padding: "30px",
  borderRadius: "16px",
  textAlign: "center"
};

export default Home;