import React from "react";
import "../styles/AboutSection.css";

function AboutSection() {
  return (
    <section className="about-section">
      <div className="container about-grid">
        <div className="about-text">
          <h3>About Me</h3>
          <p>
            I’m a Data, AI, and Product Leader. Since 2007 I’ve helped organizations
            make smarter, faster decisions by combining product thinking with
            high-leverage data systems and responsible AI.
          </p>
          <a className="about-btn" href="/about">Know More</a>
        </div>
        <div className="about-visual">
          <img src="https://res.cloudinary.com/dzbev5zdy/image/upload/v1756751597/pranav_img_3_b5ecaj.jpg" alt="About" className="about-img"/>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
