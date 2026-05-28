import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:5000/api";

const Appointment = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    patientName: "",
    doctorName: "",
    date: ""
  });

  const [loading, setLoading] = useState(false);

  const handleBook = async () => {
    const token = localStorage.getItem("token");

    // ❌ NOT LOGGED IN
    if (!token) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    // ❌ VALIDATION
    if (!form.patientName || !form.doctorName || !form.date) {
      alert("All fields are required ❌");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(`${API}/appointments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token
        },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Booking failed");
        return;
      }

      alert("Appointment Booked ✅");

      // 🔄 RESET FORM
      setForm({
        patientName: "",
        doctorName: "",
        date: ""
      });

    } catch (err) {
      console.log(err);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={container}>

      <h2 style={title}>📅 Book Appointment</h2>

      <div style={card}>

        <input
          placeholder="Patient Name"
          value={form.patientName}
          onChange={(e) =>
            setForm({ ...form, patientName: e.target.value })
          }
          style={input}
        />

        <input
          placeholder="Doctor Name"
          value={form.doctorName}
          onChange={(e) =>
            setForm({ ...form, doctorName: e.target.value })
          }
          style={input}
        />

        <input
          type="date"
          value={form.date}
          onChange={(e) =>
            setForm({ ...form, date: e.target.value })
          }
          style={input}
        />

        <button onClick={handleBook} style={btn}>
          {loading ? "Booking..." : "Book Appointment"}
        </button>

      </div>

    </div>
  );
};

export default Appointment;

/* ================= STYLES ================= */

const container = {
  color: "#fff",
  display: "flex",
  flexDirection: "column",
  alignItems: "center"
};

const title = {
  marginBottom: "20px",
  fontSize: "26px",
  fontWeight: "bold"
};

const card = {
  background: "rgba(255,255,255,0.08)",
  backdropFilter: "blur(12px)",
  padding: "30px",
  borderRadius: "16px",
  display: "flex",
  flexDirection: "column",
  gap: "15px",
  width: "320px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.3)"
};

const input = {
  padding: "10px",
  borderRadius: "8px",
  border: "none",
  outline: "none"
};

const btn = {
  padding: "10px",
  background: "linear-gradient(135deg, #22c55e, #4ade80)",
  border: "none",
  color: "#fff",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold"
};