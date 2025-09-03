import React, { useEffect, useState } from "react";
import "../styles/Portfolio.css";

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(false);

  // Animate cards on scroll
  useEffect(() => {
    const revealEls = document.querySelectorAll(".reveal-on-scroll");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in-view");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.18 }
    );
    revealEls.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const milestones = [
    { year: "2007", label: "IBM" },
    { year: "2016", label: "CA Technologies" },
    { year: "2020", label: "ACT" },
    { year: "2022", label: "Vendasta" },
    { year: "2025", label: "Data AI & Product" },
  ];

  const experiences = [
    {
      title: "Data, AI & Product",
      org: "Data, AI & Product",
      years: "2022 – Present",
      logo:
        "https://res.cloudinary.com/dzbev5zdy/image/upload/v1756820832/Data_ai_product_portifolio_page_img_2_asigrm.jpg",
      summary:
        "Led & scaled a $200M ARR BI platform with 250+ dashboards. Delivered executive analytics, demand gen insights, RAG agents & autonomous chatbots.",
      class: "dataai",
    },
    {
      title: "Data, AI & Product",
      org: "Vendasta",
      years: "2020 – 2022",
      logo:
        "https://res.cloudinary.com/dzbev5zdy/image/upload/v1756820851/Vedesta_portifolio_img_hwjdll.png",
      summary:
        "Delivered 150+ dashboards; improved B2B sales efficiency by 40% and revenue by 15% through strategic modeling and experimentation.",
      class: "vendasta",
    },
    {
      title: "Data, AI & Product",
      org: "ACT",
      years: "2016 – 2020",
      logo:
        "https://res.cloudinary.com/dzbev5zdy/image/upload/v1756820944/ACT_portifolio_img_hitlrl.jpg",
      summary:
        "Led analytics for a $20M global business across 160+ countries, improved marketing ROI by 20% and mentored MBA teams.",
      class: "act",
    },
    {
      title: "Data, Software & Product",
      org: "CA Technologies",
      years: "2011 – 2016",
      logo:
        "https://res.cloudinary.com/dzbev5zdy/image/upload/v1756820948/CA_portifolio_img_jmd42o.jpg",
      summary:
        "Enhanced product suite, boosted NPS by 12, and streamlined deployment to increase retention by 20%.",
      class: "ca",
    },
    {
      title: "Data, Software & Product",
      org: "IBM",
      years: "2007 – 2011",
      logo:
        "https://res.cloudinary.com/dzbev5zdy/image/upload/v1756820963/IBM_portifolio_img_qtvfnx.jpg",
      summary:
        "Drove agile development; reduced order rejections by 50% and testing time by 80% via CI/CD automations.",
      class: "ibm",
    },
  ];

  return (
    <main className={`pf-page ${darkMode ? "dark-mode" : ""}`} aria-labelledby="portfolio-title">
      <div className="pf-container">
        {/* Dark Mode Toggle */}
        <div className="dark-toggle">
          <button onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>

        {/* Header Block */}
        <header className="pf-hero pf-section-top">
          <div className="pf-hero__media hover-zoom">
            <img
              src="https://res.cloudinary.com/dzbev5zdy/image/upload/v1756820798/portifolio_page_img_1_jmpnzu.png"
              alt="Pranay Agarwal"
            />
          </div>
          <div className="pf-hero__copy">
            <h1 id="portfolio-title" className="ribbon-title">
              Portfolio
            </h1>
            <p className="pf-lead">
              Explore how I’ve blended innovation and impact—professionally and
              personally. From leading data, AI, and product strategies at
              startups and Fortune 500s to building solutions that serve
              millions, my work is rooted in purpose. Outside the boardroom, I’ve
              launched education initiatives and served on advisory boards to
              create lasting social value.
            </p>
          </div>
        </header>

      

        {/* Roadmap */}
        <section className="pf-section pf-roadmap" aria-label="Career Roadmap">
            {/* Milestones */}
        <div className="milestones">
          {milestones.map((m, i) => (
            <div
              className={`milestone reveal-on-scroll delay-${i}`}
              key={m.year}
            >
              <div className="milestone__year">{m.year}</div>
              <div className="milestone__label">{m.label}</div>
            </div>
          ))}
        </div>
          <div className="road-wrap" aria-hidden="true">
            <svg
              className="road-svg"
              viewBox="0 0 1200 200"
              preserveAspectRatio="none"
            >
              <path
                d="M20,160 C220,120 380,140 560,120 C740,100 940,120 1180,80"
                className="road-surface"
              />
              <path
                d="M20,160 C220,120 380,140 560,120 C740,100 940,120 1180,80"
                className="road-centerline"
              />
            </svg>
          </div>
        </section>

        {/* Professional Experience */}
        <section
          className="pf-section pf-section-bottom"
          aria-labelledby="experience-title"
          id="experience"
        >
          <h2 id="experience-title" className="section-heading chip">
            Professional Experience
          </h2>

          <div className="experience-grid">
            {experiences.map((exp, idx) => (
              <article
                key={idx}
                className={`exp-card reveal-on-scroll ${exp.class}`}
              >
                <div className="exp-media hover-zoom">
                  <img src={exp.logo} alt={`${exp.org} logo`} />
                </div>
                <div className="exp-body">
                  <h3 className="exp-title">
                    {exp.title}
                    <span className="exp-org"> — {exp.org}</span>
                  </h3>
                  <div className="exp-years">{exp.years}</div>
                  <p className="exp-summary">{exp.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
