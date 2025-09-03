import React, { useState } from "react";
import "../styles/ExpertiseSection.css";
import { motion } from "framer-motion";

const items = [
  { icon: "📊", title: "Strategy & Direction", text: "I create product strategies aligned with business goals and user needs, ensuring long-term growth." },
  { icon: "📈", title: "Product-Market Fit & Forecasting", text: "I validate products against real-world needs to ensure relevance, adoption, and value." },
  { icon: "📌", title: "KPI & Performance Tracking", text: "I track key metrics to drive continuous improvement and align with performance goals." },
  { icon: "📑", title: "Data-Driven Decision Making", text: "I convert complex data into clear insights, helping teams make informed decisions." },
];

function ExpertiseCard({ it, idx }) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left; // mouse X inside card
    const y = e.clientY - rect.top; // mouse Y inside card
    const rotateX = ((y / rect.height) - 0.5) * -15; // tilt range
    const rotateY = ((x / rect.width) - 0.5) * 15;
    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <motion.div
      className="expertise-card"
      key={idx}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.2, duration: 0.6 }}
      viewport={{ once: true }}
      style={{
        transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="expertise-icon">{it.icon}</div>
      <h5>{it.title}</h5>
      <p>{it.text}</p>
    </motion.div>
  );
}

function ExpertiseSection() {
  return (
    <section className="expertise-section">
      <div className="container">
        <h3 className="expertise-heading">My Expertise</h3>
        <div className="exp-ribbon">Product Strategist & Data Analyst</div>

        <div className="expertise-grid">
          {items.map((it, idx) => (
            <ExpertiseCard it={it} idx={idx} key={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ExpertiseSection;
