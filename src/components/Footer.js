// src/components/Footer.js
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer-section">
      <Container>
        <Row className="align-items-center">
          <Col md={6} className="text-center text-md-start">
            <p className="footer-text">
              © {new Date().getFullYear()} Pranay Agarwal. All rights reserved.
            </p>
          </Col>
          <Col md={6} className="text-center text-md-end">
            <div className="footer-links">
              <a href="https://www.linkedin.com/in/agarwal-pranay/" target="_blank" rel="noreferrer">LinkedIn</a>
              <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
              <a href="/contact">Contact</a>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
