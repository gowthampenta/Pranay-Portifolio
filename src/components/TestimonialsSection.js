import React from "react";
import "../styles/TestimonialsSection.css";

const testimonials = [
  {
    text: "Pranay’s strategic mindset, data expertise, and collaborative approach drive impactful results—an asset in BI, Product, or Data & AI.",
    name: "samantha poons",
    designation: "ATB Financial - Product Person",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
    bg: "#f3e8ff"
  },
  {
    text: "During his time as my manager at Vendasta, I admired Pranay’s professionalism, steady leadership, and unwavering support.",
    name: "Paige Sutherland",
    designation: "7Shifts - Product Marketing",
    img: "https://randomuser.me/api/portraits/women/65.jpg",
    bg: "#e0f2fe"
  },
  {
    text: "Pranay greatly influenced my growth, guiding me in Tableau and Salesforce while sharpening my problem-solving and data skills.",
    name: "Randy Mims",
    designation: "ACT - Scrum Master",
    img: "https://randomuser.me/api/portraits/men/66.jpg",
    bg: "#fee2e2"
  },
  {
    text: "Pranay stands out for asking the right strategic questions, reframing problems, and delivering smarter solutions.",
    name: "Simmy Ziv-el",
    designation: "FineTune by Prometric - Chief Strategy Officer",
    img: "https://randomuser.me/api/portraits/men/33.jpg",
    bg: "#fef9c3"
  },
  {
    text: "I’ve known Pranay for over three years, seeing him rise from intern to Director while earning an MBA and completing Harvard’s leadership program.",
    name: "Jim Larimore",
    designation: "EdTech Consultant",
    img: "https://randomuser.me/api/portraits/men/55.jpg",
    bg: "#dcfce7"
  },
];

function TestimonialsSection() {
  return (
    <section className="testimonials-section">
      <div className="container">
        <h3 className="testi-heading">✨ Testimonials ✨</h3>
        <div className="testi-grid">
          {testimonials.map((t, i) => (
            <div
              className="testi-card"
              style={{ backgroundColor: t.bg }}
              key={i}
            >
              <div className="testi-stars">★★★★★</div>
              <p className="testi-text">{t.text}</p>
              <div className="testi-user">
                <img src={t.img} alt={t.name} className="testi-img" />
                <div>
                  <h4>{t.name}</h4>
                  <p>{t.designation}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
