import React, { useState } from "react";

const Patients = ({ patients = [], deletePatient, addPatient }) => {

  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    name: "",
    age: "",
    disease: ""
  });

  // 🔍 FILTER
  const filteredPatients = patients.filter(p =>
    p.name?.toLowerCase().includes(search.toLowerCase())
  );

  // ➕ ADD PATIENT
  const handleAdd = () => {
    if (!form.name || !form.age || !form.disease) {
      alert("Fill all fields");
      return;
    }

    addPatient?.(form);

    setForm({ name: "", age: "", disease: "" });
  };

  return (
    <div style={container}>

      {/* 🔷 HEADER */}
      <div style={header}>
        <h2>Patients 👨‍⚕️</h2>

        <input
          placeholder="Search patient..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={searchInput}
        />
      </div>

      {/* 🔷 ADD FORM */}
      <div style={formBox}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          style={input}
        />

        <input
          placeholder="Age"
          value={form.age}
          onChange={(e) => setForm({ ...form, age: e.target.value })}
          style={input}
        />

        <input
          placeholder="Disease"
          value={form.disease}
          onChange={(e) => setForm({ ...form, disease: e.target.value })}
          style={input}
        />

        <button onClick={handleAdd} style={addBtn}>
          Add ➕
        </button>
      </div>

      {/* 🔷 TABLE */}
      {filteredPatients.length === 0 ? (
        <div style={emptyBox}>
          <p>No patients found 😔</p>
        </div>
      ) : (
        <div style={tableWrapper}>
          <table style={table}>
            <thead>
              <tr style={thead}>
                <th style={th}>Name</th>
                <th style={th}>Age</th>
                <th style={th}>Disease</th>
                <th style={th}>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredPatients.map((p, i) => (
                <tr key={p._id || i} style={row(i)}>
                  <td style={td}>{p.name}</td>
                  <td style={td}>{p.age}</td>
                  <td style={td}>{p.disease}</td>
                  <td style={td}>
                    <button
                      onClick={() => deletePatient?.(p._id)}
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

export default Patients;

/* ================= STYLES ================= */

const container = { color: "#fff" };

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "20px"
};

const searchInput = {
  padding: "8px",
  borderRadius: "6px",
  border: "none",
  width: "200px"
};

const formBox = {
  display: "flex",
  gap: "10px",
  marginBottom: "20px",
  flexWrap: "wrap"
};

const input = {
  padding: "8px",
  borderRadius: "6px",
  border: "none"
};

const addBtn = {
  background: "#22c55e",
  color: "#fff",
  border: "none",
  padding: "8px 12px",
  borderRadius: "6px",
  cursor: "pointer"
};

const emptyBox = {
  background: "#1e293b",
  padding: "20px",
  borderRadius: "10px",
  textAlign: "center"
};

const tableWrapper = {
  overflowX: "auto",
  borderRadius: "10px"
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
  background: "#1e293b"
};

const thead = { background: "#334155" };

const th = { padding: "12px", textAlign: "left" };

const td = {
  padding: "12px",
  borderTop: "1px solid #334155"
};

const row = (i) => ({
  background: i % 2 === 0 ? "#1e293b" : "#0f172a"
});

const deleteBtn = {
  background: "#ef4444",
  color: "#fff",
  border: "none",
  padding: "6px 10px",
  borderRadius: "6px",
  cursor: "pointer"
};