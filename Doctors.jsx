import React, { useState } from "react";

const API = "http://localhost:5000/api";

const Doctors = ({ doctors = [], setDoctors }) => {

  const [form, setForm] = useState({
    name: "",
    specialization: ""
  });

  const [loading, setLoading] = useState(false);

  // ➕ Add Doctor
  const addDoctor = async () => {
    if (!form.name || !form.specialization) {
      alert("Fill all fields ❌");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(`${API}/doctors`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Error adding doctor");
        return;
      }

      setDoctors(prev => [...prev, data]);
      setForm({ name: "", specialization: "" });

    } catch (err) {
      console.log(err);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  // ❌ Delete Doctor
  const deleteDoctor = async (id) => {
    if (!window.confirm("Delete this doctor?")) return;

    try {
      await fetch(`${API}/doctors/${id}`, {
        method: "DELETE"
      });

      setDoctors(prev => prev.filter(d => d._id !== id));

    } catch (err) {
      console.log(err);
      alert("Delete failed");
    }
  };

  return (
    <div style={container}>

      <h2 style={title}>Doctors 👨‍⚕️</h2>

      {/* ➕ FORM */}
      <div style={formCard}>
        <input
          placeholder="Doctor Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          style={input}
        />

        <input
          placeholder="Specialization"
          value={form.specialization}
          onChange={(e) => setForm({ ...form, specialization: e.target.value })}
          style={input}
        />

        <button onClick={addDoctor} style={btn}>
          {loading ? "Adding..." : "Add Doctor"}
        </button>
      </div>

      {/* 📋 LIST */}
      {doctors.length === 0 ? (
        <p style={empty}>No doctors found</p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table style={table}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Specialization</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {doctors.map((d) => (
                <tr key={d._id} style={row}>
                  <td>{d.name}</td>
                  <td>{d.specialization}</td>
                  <td>
                    <button
                      onClick={() => deleteDoctor(d._id)}
                      style={deleteBtn}
                    >
                      Delete ❌
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
};

export default Doctors;

/* ================= STYLES ================= */

const container = {
  color: "#fff"
};

const title = {
  marginBottom: "20px",
  fontSize: "24px",
  fontWeight: "bold"
};

const formCard = {
  background: "rgba(255,255,255,0.08)",
  backdropFilter: "blur(10px)",
  padding: "20px",
  borderRadius: "12px",
  marginBottom: "20px",
  display: "flex",
  gap: "10px",
  flexWrap: "wrap"
};

const input = {
  padding: "10px",
  borderRadius: "8px",
  border: "none",
  outline: "none",
  flex: "1",
  minWidth: "200px"
};

const btn = {
  padding: "10px 15px",
  background: "linear-gradient(135deg, #3b82f6, #06b6d4)",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer"
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
  background: "#1e293b",
  borderRadius: "10px",
  overflow: "hidden"
};

const row = {
  transition: "0.2s"
};

const deleteBtn = {
  background: "#ef4444",
  color: "#fff",
  border: "none",
  padding: "6px 12px",
  borderRadius: "6px",
  cursor: "pointer"
};

const empty = {
  color: "#aaa",
  fontSize: "16px"
};