import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "STUDENT",
  });

  const navigate = useNavigate();

  const handleSignup = () => {
    // FIX: Trim inputs to avoid accidental whitespace-only entries
    const username = form.username.trim();
    const password = form.password.trim();

    if (!username || !password) {
      alert("Fill all fields");
      return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    // FIX: Prevent duplicate usernames
    const exists = users.find((u) => u.username === username);
    if (exists) {
      alert("Username already taken. Please choose another.");
      return;
    }

    users.push({ username, password, role: form.role });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Account created successfully!");
    navigate("/login");
  };

  return (
    <div style={container}>
      <h2>📝 Signup</h2>

      <input
        placeholder="Username"
        value={form.username}
        onChange={(e) => setForm({ ...form, username: e.target.value })}
        style={input}
      />

      <input
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        style={input}
      />

      <select
        value={form.role}
        onChange={(e) => setForm({ ...form, role: e.target.value })}
        style={input}
      >
        <option value="STUDENT">Student</option>
        <option value="ADMIN">Admin</option>
      </select>

      <button onClick={handleSignup} style={btn}>
        Create Account
      </button>
    </div>
  );
}

const container = {
  textAlign: "center",
  padding: "50px",
  color: "white",
};

const input = {
  display: "block",
  padding: "10px",
  margin: "10px auto",
  borderRadius: "5px",
  width: "200px",
};

const btn = {
  padding: "10px 20px",
  background: "#00c6ff",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};

export default Signup;
