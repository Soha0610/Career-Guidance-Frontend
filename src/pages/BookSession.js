import React, { useState, useEffect } from "react";
import { addSession } from "../services/api";
import { useNavigate } from "react-router-dom";

function BookSession() {
  const navigate = useNavigate();
  const user = localStorage.getItem("user") || "";

  const [form, setForm] = useState({
    studentName: user, // FIX: Pre-fill student name from logged-in user
    counsellorName: "",
    date: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Auto-fill counsellor from Careers page selection
  useEffect(() => {
    const saved = localStorage.getItem("selectedCounsellor");
    if (saved) {
      setForm((prev) => ({ ...prev, counsellorName: saved }));
    }
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    // FIX: Validate all fields before submitting
    if (!form.studentName.trim() || !form.counsellorName.trim() || !form.date) {
      setError("Please fill in all fields.");
      return;
    }

    // FIX: Prevent booking a past date
    const today = new Date().toISOString().split("T")[0];
    if (form.date < today) {
      setError("Please select a future date.");
      return;
    }

    setError("");
    setLoading(true);

    addSession(form)
      .then(() => {
        alert("🎉 Session Booked!");
        localStorage.removeItem("selectedCounsellor");
        navigate("/mysessions");
      })
      .catch(() => {
        setError("Failed to book session. Please try again.");
      })
      .finally(() => setLoading(false));
  };

  return (
    <div style={{ padding: "20px", color: "white" }}>
      <h2>📅 Book Session</h2>

      {error && <p style={{ color: "#ff4d4d" }}>{error}</p>}

      <input
        name="studentName"
        placeholder="Your Name"
        value={form.studentName}
        onChange={handleChange}
        style={input}
      />

      <input
        name="counsellorName"
        placeholder="Counsellor"
        value={form.counsellorName}
        onChange={handleChange}
        style={input}
      />

      <input
        type="date"
        name="date"
        value={form.date}
        onChange={handleChange}
        style={input}
        min={new Date().toISOString().split("T")[0]}
      />

      <button onClick={handleSubmit} style={btn} disabled={loading}>
        {loading ? "Booking..." : "Book Now"}
      </button>
    </div>
  );
}

const input = {
  display: "block",
  margin: "10px 0",
  padding: "10px",
  width: "250px",
  borderRadius: "5px",
};

const btn = {
  padding: "10px 20px",
  background: "#ff7e5f",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};

export default BookSession;
