import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={container}>
      
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 style={title}>
          Welcome to Career Guidance Platform 🎓
        </h1>

        <p style={subtitle}>
          Explore careers and book sessions with experts.
        </p>

        <div style={{ marginTop: "20px" }}>
          <Link to="/careers">
            <button style={btnPrimary}>Explore Careers</button>
          </Link>

          <Link to="/book">
            <button style={btnSecondary}>Book Session</button>
          </Link>
        </div>
      </motion.div>

    </div>
  );
}

const container = {
  height: "80vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  textAlign: "center",
  color: "white",
};

const title = {
  fontSize: "40px",
  fontWeight: "600",
};

const subtitle = {
  fontSize: "18px",
  marginTop: "10px",
};

const btnPrimary = {
  padding: "12px 20px",
  margin: "10px",
  borderRadius: "8px",
  border: "none",
  background: "#ff7e5f",
  color: "white",
  fontWeight: "bold",
  cursor: "pointer",
};

const btnSecondary = {
  padding: "12px 20px",
  margin: "10px",
  borderRadius: "8px",
  border: "none",
  background: "#00c6ff",
  color: "white",
  fontWeight: "bold",
  cursor: "pointer",
};

export default Home;