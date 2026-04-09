import React, { useState, useEffect } from "react";
import { getCareers } from "../services/api";
import axios from "axios";

const BASE_URL = "http://localhost:8080";

function AdminPanel() {
  const [careers, setCareers] = useState([]);
  const [form, setForm] = useState({ title: "", description: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchCareers = () => {
    getCareers().then((res) => setCareers(res.data)).catch(() => {});
  };

  useEffect(() => {
    fetchCareers();
  }, []);

  const handleAdd = () => {
    setError("");
    setSuccess("");

    if (!form.title.trim() || !form.description.trim()) {
      setError("Both title and description are required.");
      return;
    }

    // Check for duplicate title
    const exists = careers.find(
      (c) => c.title.toLowerCase() === form.title.trim().toLowerCase()
    );
    if (exists) {
      setError("A career with that title already exists.");
      return;
    }

    setLoading(true);
    axios
      .post(`${BASE_URL}/careers`, {
        title: form.title.trim(),
        description: form.description.trim(),
      })
      .then(() => {
        setSuccess(`✅ "${form.title.trim()}" added successfully!`);
        setForm({ title: "", description: "" });
        fetchCareers();
      })
      .catch(() => setError("Failed to add career. Is the backend running?"))
      .finally(() => setLoading(false));
  };

  const handleDelete = (id, title) => {
    if (!window.confirm(`Delete "${title}"?`)) return;
    axios
      .delete(`${BASE_URL}/careers/${id}`)
      .then(() => fetchCareers())
      .catch(() => setError("Failed to delete career."));
  };

  return (
    <div style={page}>
      <h2>🛠️ Admin Panel — Manage Careers</h2>

      {/* Add Career Form */}
      <div style={card}>
        <h3 style={{ marginTop: 0 }}>➕ Add New Career</h3>

        {error && <p style={errorStyle}>{error}</p>}
        {success && <p style={successStyle}>{success}</p>}

        <input
          placeholder="Career Title (e.g. UX Designer)"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          style={input}
        />
        <textarea
          placeholder="Description — what does this role involve?"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          rows={4}
          style={{ ...input, resize: "vertical" }}
        />
        <button onClick={handleAdd} style={addBtn} disabled={loading}>
          {loading ? "Adding..." : "Add Career"}
        </button>
      </div>

      {/* Existing Careers List */}
      <h3 style={{ color: "white" }}>📋 Existing Careers ({careers.length})</h3>

      {careers.length === 0 && (
        <p style={{ color: "#ccc" }}>No careers yet. Add one above!</p>
      )}

      {careers.map((c) => (
        <div key={c.id} style={careerCard}>
          <div style={{ flex: 1 }}>
            <h4 style={{ margin: "0 0 4px" }}>{c.title}</h4>
            <p style={{ margin: 0, color: "#555", fontSize: "14px" }}>
              {c.description}
            </p>
          </div>
          <button
            onClick={() => handleDelete(c.id, c.title)}
            style={deleteBtn}
          >
            🗑️ Delete
          </button>
        </div>
      ))}
    </div>
  );
}

const page = { padding: "20px", color: "white", maxWidth: "700px", margin: "0 auto" };
const card = {
  background: "white",
  color: "#333",
  padding: "20px",
  borderRadius: "10px",
  marginBottom: "20px",
  boxShadow: "0 6px 15px rgba(0,0,0,0.2)",
};
const input = {
  display: "block",
  width: "100%",
  padding: "10px",
  margin: "8px 0",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "14px",
  boxSizing: "border-box",
};
const addBtn = {
  marginTop: "8px",
  padding: "10px 20px",
  background: "#ff7e5f",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold",
};
const careerCard = {
  background: "white",
  color: "#333",
  padding: "14px 16px",
  borderRadius: "8px",
  marginBottom: "10px",
  display: "flex",
  alignItems: "center",
  gap: "12px",
  boxShadow: "0 3px 8px rgba(0,0,0,0.15)",
};
const deleteBtn = {
  padding: "6px 12px",
  background: "#ff4d4d",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  whiteSpace: "nowrap",
};
const errorStyle = { color: "#ff4d4d", margin: "6px 0" };
const successStyle = { color: "#28a745", margin: "6px 0" };

export default AdminPanel;
