import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/ExperienceSection.css";

function ExperienceSection() {
  const navigate = useNavigate();

  return (
    <section className="experience-latest">
      <div className="container exp-grid">
        {/* Left Content */}
        <div className="exp-content">
          <h3 className="exp-ribbon">Professional Experience</h3>
          <h4 className="exp-subtitle">
            Enterprise AI & Data Transformation That Drives Results
          </h4>
          <p className="exp-text">
            I architect enterprise-scale data ecosystems and AI/ML platforms
            that transform how B2B companies, B2C organizations, and marketplace
            platforms compete and grow. Over 15+ years, I've delivered measurable
            P&L transformation through advanced analytics, predictive modeling,
            and data-driven operational optimization across Health Tech, EdTech,
            Information Technology, and Travel sectors—proving that strategic
            data implementation creates sustainable competitive advantage
            regardless of business model or industry vertical.
          </p>

          <button
            className="btn-know"
            onClick={() => navigate("/portfolio")}
          >
            Know More →
          </button>
        </div>

        {/* Right Image */}
        <div className="exp-photo">
          <img
            src="https://res.cloudinary.com/dzbev5zdy/image/upload/v1756741185/pranav_img_2_h6iynh.jpg"
            alt="Pranay speaking"
          />
        </div>
      </div>
    </section>
  );
}

export default ExperienceSection;
