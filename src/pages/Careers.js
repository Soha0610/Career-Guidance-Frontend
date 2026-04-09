import React, { useEffect, useState } from "react";
import { getCareers } from "../services/api";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

// Counsellor Mapping
const counsellors = {
  "Software Engineer": ["Dr. Rao", "Mr. Kumar"],
  "Data Scientist": ["Dr. Mehta", "Ms. Anjali"],
  "Cyber Security Analyst": ["Mr. Singh"],
  "Cloud Engineer": ["Ms. Priya"],
};

function Careers() {
  const [careers, setCareers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  // FIX: Use useNavigate instead of window.location.href to avoid full page reload
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem("user");

  useEffect(() => {
    getCareers()
      .then((res) => setCareers(res.data))
      .catch(() => setError("Failed to load careers."))
      .finally(() => setLoading(false));
  }, []);

  const handleSelect = (name) => {
    localStorage.setItem("selectedCounsellor", name);
    navigate("/book");
  };

  if (loading) return <p style={{ padding: "20px", color: "white" }}>Loading careers...</p>;

  return (
    <div style={{ padding: "20px", color: "white" }}>
      <h2>✨ Careers</h2>

      {error && <p style={{ color: "#ff4d4d" }}>{error}</p>}

      {/* FIX: Show message when no careers found */}
      {!error && careers.length === 0 && (
        <p>No careers available yet. Check back later!</p>
      )}

      {careers.map((c) => (
        <motion.div
          key={c.id}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
          style={cardStyle}
        >
          <h3>{c.title}</h3>
          <p>{c.description}</p>

          {counsellors[c.title] && (
            <>
              <p><b>Available Counsellors:</b></p>
              {counsellors[c.title].map((name, index) => (
                <button
                  key={index}
                  style={counsellorBtn}
                  // FIX: Clicking counsellor when not logged in should redirect to login
                  onClick={() => isLoggedIn ? handleSelect(name) : navigate("/login")}
                >
                  👩‍🏫 {name}
                </button>
              ))}
            </>
          )}

          {/* FIX: Show message if no counsellors mapped for this career */}
          {!counsellors[c.title] && (
            <p style={{ color: "#888" }}>No counsellors assigned yet.</p>
          )}
        </motion.div>
      ))}
    </div>
  );
}

const cardStyle = {
  background: "white",
  color: "#333",
  padding: "15px",
  borderRadius: "10px",
  marginBottom: "15px",
  boxShadow: "0 6px 15px rgba(0,0,0,0.2)",
};

const counsellorBtn = {
  display: "block",
  margin: "5px 0",
  padding: "6px 12px",
  borderRadius: "6px",
  border: "none",
  background: "#00c6ff",
  color: "white",
  cursor: "pointer",
};

export default Careers;
