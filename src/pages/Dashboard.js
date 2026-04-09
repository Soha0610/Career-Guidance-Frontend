import React, { useEffect, useState } from "react";
import { getSessions } from "../services/api";

function Dashboard() {
  const user = localStorage.getItem("user");
  const role = localStorage.getItem("role");

  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getSessions()
      .then((res) => {
        if (role === "ADMIN") {
          setSessions(res.data);
        } else {
          // FIX: role/user are captured in closure — added them to deps
          const filtered = res.data.filter((s) => s.studentName === user);
          setSessions(filtered);
        }
      })
      .catch(() => setError("Failed to load sessions."))
      .finally(() => setLoading(false));
  }, [user, role]);

  if (loading) return <p style={{ padding: "20px", color: "white" }}>Loading...</p>;

  return (
    <div style={{ padding: "20px", color: "white" }}>
      <h1>Welcome {user} 👋</h1>
      <p>Role: {role}</p>

      <h2>📅 {role === "ADMIN" ? "All Sessions" : "Booked Sessions"}</h2>

      {error && <p style={{ color: "#ff4d4d" }}>{error}</p>}

      {!error && sessions.length === 0 && (
        <p>No sessions booked yet ❗</p>
      )}

      {sessions.map((s) => (
        <div key={s.id} style={card}>
          <p><b>Student:</b> {s.studentName}</p>
          <p><b>Counsellor:</b> {s.counsellorName}</p>
          <p><b>Date:</b> {s.date}</p>
        </div>
      ))}
    </div>
  );
}

const card = {
  background: "white",
  color: "#333",
  padding: "10px",
  margin: "10px 0",
  borderRadius: "8px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
};

export default Dashboard;
