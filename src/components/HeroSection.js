import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import "../styles/HeroSection.css";

function HeroSection() {
  return (
    <section className="hero-section">
      <Container>
        <Row className="align-items-center">
          {/* 🔹 Left: Hero Image */}
          <Col md={5} className="text-center">
            <img
              src="https://res.cloudinary.com/dzbev5zdy/image/upload/v1756712989/Pranay_Agarwal_photo_lloppf.png"
              alt="Pranay Agarwal"
              className="hero-image"
            />
          </Col>

          {/* 🔹 Right: Text Content */}
          <Col md={7} className="hero-text">
            <h1 className="hero-title">Pranay Agarwal</h1>
            <h2 className="hero-subtitle">
              P&amp;L Transformation Executive · Data, AI &amp; Product Leader · Harvard-Trained
            </h2>
            <p className="hero-description">
              Driving growth and innovation through data-driven strategy, product excellence,
              and AI solutions that transform businesses worldwide.
            </p>
            <div className="hero-buttons">
              <Button
                as={NavLink}
                to="/contact"
                variant="warning"
                size="lg"
                className="me-3 hero-cta m-2"
              >
                Schedule a Call
              </Button>
              <Button
                as={NavLink}
                to="/portfolio"
                variant="outline-primary"
                size="lg"
                className="hero-cta-outline m-2"
              >
                View Portfolio
              </Button>
            </div>
          </Col>
        </Row>
      </Container>

      {/* 🔹 Floating Reach Out Button - Mobile Only */}
      <Button
        as={NavLink}
        to="/contact"
        className="floating-cta mobile-only"
        variant="warning"
      >
        Reach Out
      </Button>
    </section>
  );
}

export default HeroSection;
