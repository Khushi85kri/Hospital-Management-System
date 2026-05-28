import React from "react";

const About = () => {
  return (
    <div style={container}>

      {/* 🔷 HERO */}
      <div style={hero}>
        <div>
          <h1 style={heading}>About Our Hospital 🏥</h1>
          <p style={subText}>
            Delivering advanced healthcare with compassion, innovation & trust.
          </p>
        </div>

        <img
          src="https://cdn3d.iconscout.com/3d/premium/thumb/hospital-3d-icon-download-in-png-blend-fbx-gltf-file-formats--medical-healthcare-building-pack-illustrations-5599693.png"
          alt="hospital"
          style={heroImg}
        />
      </div>

      {/* 🔷 INTRO */}
      <div style={glass}>
        <p style={para}>
          We provide high-quality healthcare services using modern technology
          and expert doctors. Our mission is to ensure patient safety,
          comfort, and satisfaction at every step of treatment.
        </p>
      </div>

      {/* 🔷 MISSION / VISION */}
      <div style={grid}>
        <div style={card}>
          <h2>🎯 Mission</h2>
          <p>Deliver affordable & quality healthcare with compassion.</p>
        </div>

        <div style={card}>
          <h2>🌟 Vision</h2>
          <p>Become a trusted leader in modern healthcare solutions.</p>
        </div>
      </div>

      {/* 🔷 SERVICES */}
      <h2 style={section}>Our Services</h2>
      <div style={grid}>
        {[
          "24/7 Emergency 🚑",
          "Expert Doctors 👨‍⚕️",
          "Diagnostics 🧪",
          "Online Booking 📅",
          "Pharmacy 💊"
        ].map((item) => (
          <div key={item} style={card}>
            {item}
          </div>
        ))}
      </div>

      {/* 🔷 DEPARTMENTS */}
      <h2 style={section}>Departments</h2>
      <div style={grid}>
        {[
          "Cardiology ❤️",
          "Neurology 🧠",
          "Orthopedics 🦴",
          "Pediatrics 👶",
          "General Medicine 🏥"
        ].map((dept) => (
          <div key={dept} style={card}>
            {dept}
          </div>
        ))}
      </div>

      {/* 🔷 CONTACT */}
      <div style={contact}>
        <div>
          <h2>Contact Us</h2>
          <p>📍 India</p>
          <p>📞 +91 9876543210</p>
          <p>📧 hospital@email.com</p>
        </div>

        <img
          src="https://cdn3d.iconscout.com/3d/premium/thumb/customer-support-3d-icon-download-in-png-blend-fbx-gltf-file-formats--call-center-service-help-desk-pack-business-icons-5528595.png"
          alt="support"
          style={supportImg}
        />
      </div>

    </div>
  );
};

export default About;

/* ================= STYLES ================= */

const container = {
  color: "#fff",
  padding: "20px"
};

const hero = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  background: "linear-gradient(135deg, #4f46e5, #06b6d4)",
  padding: "40px",
  borderRadius: "20px",
  marginBottom: "30px",
  boxShadow: "0 15px 40px rgba(0,0,0,0.4)"
};

const heading = {
  fontSize: "34px",
  fontWeight: "bold"
};

const subText = {
  marginTop: "10px",
  opacity: 0.9
};

const heroImg = {
  width: "180px",
  animation: "float 3s ease-in-out infinite"
};

const para = {
  lineHeight: "1.8",
  fontSize: "16px"
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: "20px",
  marginBottom: "30px"
};

const glass = {
  background: "rgba(255,255,255,0.08)",
  backdropFilter: "blur(12px)",
  padding: "20px",
  borderRadius: "16px",
  marginBottom: "25px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.3)"
};

const card = {
  background: "rgba(255,255,255,0.08)",
  backdropFilter: "blur(10px)",
  padding: "20px",
  borderRadius: "16px",
  textAlign: "center",
  cursor: "pointer",
  transition: "0.3s",
  boxShadow: "0 6px 15px rgba(0,0,0,0.3)"
};

const section = {
  marginBottom: "15px",
  fontSize: "22px"
};

const contact = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  background: "#1e293b",
  padding: "30px",
  borderRadius: "16px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.4)"
};

const supportImg = {
  width: "140px"
};