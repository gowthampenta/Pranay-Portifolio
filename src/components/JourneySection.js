import React from "react";
import { motion } from "framer-motion";
import "../styles/JourneySection.css";

const items = [
  { color: "#FAD961", title: "Customer Obsession", text: "Relentlessly prioritize user value and experience.", year: "2010" },
  { color: "#A8E6CF", title: "Data First", text: "Decisions anchored in metrics, experimentation, and insight.", year: "2013" },
  { color: "#FFD3B6", title: "Build–Measure–Learn", text: "Tight loops to discover truth and deliver faster.", year: "2017" },
  { color: "#B0E0FF", title: "Clarity & Focus", text: "Simple roadmaps, aligned teams, accountable outcomes.", year: "2022" },
];

function JourneySection() {
  return (
    <section className="journey-section">
      <div className="container">
        <h3 className="journey-heading">Journey & Principles</h3>
        <div className="journey-list">
          {items.map((it, idx) => (
            <motion.div
              key={idx}
              className="journey-item"
              style={{ backgroundColor: it.color }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              whileHover={{ scale: 1.05, boxShadow: "0 8px 24px rgba(0,0,0,0.15)" }}
            >
              <div className="journey-dot" />
              <div className="journey-content">
                <h5>{it.title}</h5>
                <p>{it.text}</p>
                <span className="journey-year">{it.year}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default JourneySection;
