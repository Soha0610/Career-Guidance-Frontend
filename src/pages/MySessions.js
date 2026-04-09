import React, { useEffect, useState } from "react";
import { getSessions } from "../services/api";

function MySessions() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const user = localStorage.getItem("user");

  useEffect(() => {
    getSessions()
      .then((res) => {
        const filtered = res.data.filter((s) => s.studentName === user);
        setSessions(filtered);
      })
      .catch(() => setError("Failed to load sessions."))
      .finally(() => setLoading(false));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (loading) return <p style={{ padding: "20px", color: "white" }}>Loading...</p>;

  return (
    <div style={{ padding: "20px", color: "white" }}>
      <h2>📅 My Sessions</h2>

      {error && <p style={{ color: "#ff4d4d" }}>{error}</p>}

      {/* FIX: Show message when no sessions exist */}
      {!error && sessions.length === 0 && (
        <p>No sessions booked yet. <a href="/book" style={{ color: "#00c6ff" }}>Book one now!</a></p>
      )}

      {sessions.map((s) => (
        <div key={s.id} style={card}>
          {/* FIX: Added labels so cards aren't bare unlabelled text */}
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

export default MySessions;
