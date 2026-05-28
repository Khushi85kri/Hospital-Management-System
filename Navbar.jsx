import React from "react";
import { FaBell, FaUserCircle, FaSearch } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

const Navbar = ({ onLogout }) => {

  const token = localStorage.getItem("token");
  const userEmail = localStorage.getItem("userEmail");
  const location = useLocation();

  return (
    <div style={navbarStyle}>

      {/* LEFT - NAV LINKS */}
      <div style={navLinks}>
        <Link to="/" style={link(location.pathname === "/")}>Home</Link>
        <Link to="/about" style={link(location.pathname === "/about")}>About</Link>
        <Link to="/doctor" style={link(location.pathname === "/doctor")}>Doctors</Link>
      </div>

      {/* CENTER - SEARCH */}
      <div style={searchBox}>
        <FaSearch style={{ marginRight: "10px", color: "#94a3b8" }} />
        <input
          type="text"
          placeholder="Search..."
          style={inputStyle}
        />
      </div>

      {/* RIGHT */}
      <div style={rightSection}>

        {/* Notification */}
        {token && (
          <div style={iconWrapper}>
            <FaBell size={18} />
            <span style={notificationDot}></span>
          </div>
        )}

        {/* Profile */}
        {token && (
          <div style={profile}>
            <FaUserCircle size={26} />
            <span style={{ marginLeft: "8px" }}>
              {userEmail ? userEmail.split("@")[0] : "User"}
            </span>
          </div>
        )}

        {/* Logout */}
        {token && (
          <button onClick={onLogout} style={logoutBtn}>
            Logout
          </button>
        )}

        {/* Login button (if not logged in) */}
        {!token && (
          <Link to="/login" style={loginBtn}>
            Login
          </Link>
        )}

      </div>
    </div>
  );
};

export default Navbar;

//////////////// STYLES //////////////////

const navbarStyle = {
  height: "65px",
  background: "#1e293b",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "0 20px",
  borderBottom: "1px solid #334155"
};

const navLinks = {
  display: "flex",
  gap: "20px"
};

const link = (active) => ({
  color: active ? "#38bdf8" : "#fff",
  textDecoration: "none",
  fontWeight: active ? "bold" : "normal"
});

const searchBox = {
  display: "flex",
  alignItems: "center",
  background: "#0f172a",
  padding: "8px 12px",
  borderRadius: "8px",
  width: "250px"
};

const inputStyle = {
  background: "transparent",
  border: "none",
  outline: "none",
  color: "#fff",
  width: "100%"
};

const rightSection = {
  display: "flex",
  alignItems: "center",
  gap: "15px"
};

const iconWrapper = {
  position: "relative",
  cursor: "pointer",
  color: "#fff"
};

const notificationDot = {
  position: "absolute",
  top: "-4px",
  right: "-4px",
  width: "8px",
  height: "8px",
  background: "red",
  borderRadius: "50%"
};

const profile = {
  display: "flex",
  alignItems: "center",
  color: "#fff"
};

const logoutBtn = {
  padding: "7px 12px",
  background: "#ef4444",
  border: "none",
  borderRadius: "6px",
  color: "#fff",
  cursor: "pointer"
};

const loginBtn = {
  color: "#38bdf8",
  textDecoration: "none",
  fontWeight: "bold"
};