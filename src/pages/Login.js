import React, { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const handleLogin = () => {
    setError("");
    const username = form.username.trim();
    const password = form.password.trim();

    if (!username || !password) {
      setError("Please fill in all fields.");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Debug: visible in browser DevTools console
    console.log("Registered users:", users);
    console.log("Attempting login as:", username);

    const found = users.find(
      (u) => u.username === username && u.password === password
    );

    if (found) {
      localStorage.setItem("user", found.username);
      localStorage.setItem("role", found.role);
      // Full redirect — ensures Navbar and all components re-mount with fresh state
      window.location.href = "/dashboard";
    } else {
      setError("Invalid username or password. Please try again.");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleLogin();
  };

  return (
    <div style={container}>
      <h2>🔐 Login</h2>

      {error && (
        <p style={{ color: "#ff4d4d", marginBottom: "10px" }}>{error}</p>
      )}

      <input
        placeholder="Username"
        value={form.username}
        onChange={(e) => setForm({ ...form, username: e.target.value })}
        onKeyDown={handleKeyDown}
        style={input}
      />

      <input
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        onKeyDown={handleKeyDown}
        style={input}
      />

      <button onClick={handleLogin} style={btn}>
        Login
      </button>

      <p style={{ marginTop: "15px" }}>
        Don't have an account? <Link to="/signup">Signup</Link>
      </p>
    </div>
  );
}

const container = { textAlign: "center", padding: "50px", color: "white" };
const input = {
  display: "block",
  padding: "10px",
  margin: "10px auto",
  borderRadius: "5px",
  width: "200px",
};
const btn = {
  padding: "10px 20px",
  background: "#ff7e5f",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};

export default Login;
