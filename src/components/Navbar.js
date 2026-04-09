import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const location = useLocation();

  useEffect(() => {
    setUser(localStorage.getItem("user"));
    setRole(localStorage.getItem("role"));
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    localStorage.removeItem("selectedCounsellor");
    window.location.href = "/login";
  };

  return (
    <div style={navStyle}>
      <h2 style={{ color: "white", margin: 0 }}>🎓 CareerGuide</h2>

      <div>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/careers" style={linkStyle}>Careers</Link>

        {user && (
          <>
            <Link to="/book" style={linkStyle}>Book Session</Link>
            <Link to="/mysessions" style={linkStyle}>My Sessions</Link>
            <Link to="/dashboard" style={linkStyle}>Dashboard</Link>
            {/* Only show Admin link for admins */}
            {role === "ADMIN" && (
              <Link to="/admin" style={{ ...linkStyle, color: "#ffe066" }}>
                ⚙️ Admin
              </Link>
            )}
          </>
        )}

        {!user && (
          <>
            <Link to="/login" style={linkStyle}>Login</Link>
            <Link to="/signup" style={linkStyle}>Signup</Link>
          </>
        )}
      </div>

      {user && (
        <button onClick={handleLogout} style={logoutBtn}>
          Logout
        </button>
      )}
    </div>
  );
}

const navStyle = {
  display: "flex",
  justifyContent: "space-between",
  padding: "15px 30px",
  background: "linear-gradient(135deg, #ff7e5f, #feb47b)",
  alignItems: "center",
};
const linkStyle = {
  margin: "0 10px",
  color: "white",
  textDecoration: "none",
  fontWeight: "bold",
};
const logoutBtn = {
  padding: "6px 12px",
  background: "red",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};

export default Navbar;
