import React, { useEffect, useRef } from "react";
import "../styles/Companies.css";

const companies = [
  { logo: "https://res.cloudinary.com/dzbev5zdy/image/upload/v1756737166/ACT_STUDENT_xiacss.png", learning: "Have Backbone; Disagree and Commit" },
  { logo: "https://res.cloudinary.com/dzbev5zdy/image/upload/v1756737290/FLIGHT_CENTRE_i2kygn.jpg", learning: "Hire and Develop the Best" },
  { logo: "https://res.cloudinary.com/dzbev5zdy/image/upload/v1756737385/DATA_AI_xxt6ga.png", learning: "Invent and Simplify" },
  { logo: "https://res.cloudinary.com/dzbev5zdy/image/upload/v1756737426/ATB_financial_yjvw9f.png", learning: "Continuous Improvement" },
  { logo: "https://res.cloudinary.com/dzbev5zdy/image/upload/v1756737437/VENDASTA_utvsph.png", learning: "Dive Deep" },
  { logo: "https://res.cloudinary.com/dzbev5zdy/image/upload/v1756737455/divvyDose_bliie9.png", learning: "Learn and Be Curious" },
  { logo: "https://res.cloudinary.com/dzbev5zdy/image/upload/v1756737470/CA_Technologies_b9j93j.png", learning: "Innovation" },
  { logo: "https://res.cloudinary.com/dzbev5zdy/image/upload/v1756737602/API_qu1hfu.jpg", learning: "Customer Obsession" },
  { logo: "https://res.cloudinary.com/dzbev5zdy/image/upload/v1756737611/SunnyBrook_galzpl.png", learning: "Agile Mindset" },
  { logo: "https://res.cloudinary.com/dzbev5zdy/image/upload/v1756737625/Fortune_Brands_yygr3k.png", learning: "Insist on Highest Standards" },
];

export default function Companies() {
  const rainRef = useRef(null);

  useEffect(() => {
    const container = rainRef.current;
    if (container) {
      for (let i = 0; i < 18; i++) {
        const span = document.createElement("span");
        span.textContent = "LEARNINGS";
        span.style.left = `${Math.random() * 95}%`;
        span.style.fontSize = `${14 + Math.random() * 16}px`;
        span.style.animationDuration = `${3 + Math.random() * 4}s`;
        span.style.animationDelay = `${Math.random() * 5}s`;
        container.appendChild(span);
      }
    }
  }, []);

  return (
    <section className="companies-section">
      <div className="learning-rain" ref={rainRef}></div>
      <div className="container">
        <h2 className="text-center mb-5">Companies & Learnings</h2>

        <div className="learning-paths">
          {companies.map((c, idx) => (
            <div
              key={idx}
              className={`learning-path ${idx % 2 === 0 ? "left" : "right"}`}
            >
              <img src={c.logo} alt={c.learning} className="company-logo" />
              <div className="learning-pill">{c.learning}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
