import React, { useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Appointment from "./pages/Appointments";
import Dashboard from "./pages/Dashboard";
import Doctor from "./pages/Doctors";
import Patients from "./pages/Patients";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";

const API = "http://localhost:5000/api";

// 🔐 Protected Route
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" />;
};

const App = () => {

  const navigate = useNavigate();

  const [showRegister, setShowRegister] = useState(false);

  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  });

  const [registerData, setRegisterData] = useState({
    email: "",
    password: ""
  });

  // ✅ PATIENT STATE
  const [patients, setPatients] = useState([]);

  // ✅ DOCTOR STATE (FIXED 🔥)
  const [doctors, setDoctors] = useState([]);

  // ➕ ADD PATIENT
  const addPatient = (newPatient) => {
    const patientWithId = {
      ...newPatient,
      _id: Date.now()
    };
    setPatients(prev => [...prev, patientWithId]);
  };

  // ❌ DELETE PATIENT
  const deletePatient = (id) => {
    setPatients(prev => prev.filter(p => p._id !== id));
  };

  // ================= LOGIN =================
  const handleLogin = async () => {
    if (!loginData.email || !loginData.password) {
      alert("Email & Password required");
      return;
    }

    try {
      const res = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: loginData.email.trim(),
          password: loginData.password
        })
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message);
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("userEmail", loginData.email);

      navigate("/dashboard");

    } catch (err) {
      console.log(err);
      alert("Server error");
    }
  };

  // ================= REGISTER =================
  const handleRegister = async () => {
    if (!registerData.email || !registerData.password) {
      alert("Fill all fields");
      return;
    }

    try {
      const res = await fetch(`${API}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(registerData)
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message);
        return;
      }

      alert("Registered ✅");
      setShowRegister(false);

    } catch (err) {
      console.log(err);
      alert("Server error");
    }
  };

  // ================= LOGOUT =================
  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  // 📦 Layout
  const Layout = ({ children }) => (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ flex: 1, padding: "20px" }}>{children}</div>
    </div>
  );

  return (
    <>
      <Navbar onLogout={handleLogout} />

      <Routes>

        {/* PUBLIC */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />

        {/* LOGIN */}
        <Route
          path="/login"
          element={
            <div style={container}>
              <div style={card}>

                <h2>{showRegister ? "Register" : "Login"}</h2>

                {!showRegister ? (
                  <>
                    <input
                      placeholder="Email"
                      value={loginData.email}
                      onChange={(e) =>
                        setLoginData({ ...loginData, email: e.target.value })
                      }
                      style={input}
                    />

                    <input
                      type="password"
                      placeholder="Password"
                      value={loginData.password}
                      onChange={(e) =>
                        setLoginData({ ...loginData, password: e.target.value })
                      }
                      style={input}
                    />

                    <button style={btn} onClick={handleLogin}>
                      Login
                    </button>

                    <p onClick={() => setShowRegister(true)} style={link}>
                      Create account
                    </p>
                  </>
                ) : (
                  <>
                    <input
                      placeholder="Email"
                      value={registerData.email}
                      onChange={(e) =>
                        setRegisterData({ ...registerData, email: e.target.value })
                      }
                      style={input}
                    />

                    <input
                      type="password"
                      placeholder="Password"
                      value={registerData.password}
                      onChange={(e) =>
                        setRegisterData({ ...registerData, password: e.target.value })
                      }
                      style={input}
                    />

                    <button style={btn} onClick={handleRegister}>
                      Register
                    </button>

                    <p onClick={() => setShowRegister(false)} style={link}>
                      Back to login
                    </p>
                  </>
                )}

              </div>
            </div>
          }
        />

        {/* PROTECTED */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/patients"
          element={
            <ProtectedRoute>
              <Layout>
                <Patients
                  patients={patients}
                  addPatient={addPatient}
                  deletePatient={deletePatient}
                />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* ✅ DOCTOR ROUTE FIXED 🔥 */}
        <Route
          path="/doctor"
          element={
            <ProtectedRoute>
              <Layout>
                <Doctor
                  doctors={doctors}
                  setDoctors={setDoctors}
                />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/appointment"
          element={
            <ProtectedRoute>
              <Layout>
                <Appointment />
              </Layout>
            </ProtectedRoute>
          }
        />

      </Routes>

      <Footer />
    </>
  );
};

export default App;

/* 🎨 STYLES */
const container = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "100vh",
  background: "#0f172a"
};

const card = {
  background: "#1e293b",
  padding: "30px",
  borderRadius: "10px",
  color: "#fff",
  textAlign: "center"
};

const input = {
  display: "block",
  width: "100%",
  margin: "10px 0",
  padding: "10px"
};

const btn = {
  padding: "10px",
  width: "100%",
  background: "#3b82f6",
  border: "none",
  color: "#fff",
  cursor: "pointer"
};

const link = {
  marginTop: "10px",
  color: "cyan",
  cursor: "pointer"
};