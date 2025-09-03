import React from "react";
import "../styles/StatsSection.css";

function StatsSection() {
  const stats = [
    { number: "$4B+", label: "Value Optimized", color: "#7B8FA1" },
    { number: "20M+", label: "Users Impacted", color: "#A67873" },
    { number: "17+", label: "Years of Experience", color: "#689689" },
    { number: "245+", label: "Projects Done", color: "#D5896F" },
  ];

  return (
    <section className="stats-section">
      <div className="stats-wrap">
        {stats.map((s, i) => (
          <div
            key={i}
            className="stat-card"
            style={{ backgroundColor: s.color,margin: '10px' }}
          >
            <div className="stat-number">{s.number}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default StatsSection;
