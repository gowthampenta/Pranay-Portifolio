import React from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons";
import "../styles/Header.css";

function Header() {
  return (
    <>
      {/* 🔹 Sticky Navbar */}
      <Navbar expand="lg" className="shadow-sm sticky-top custom-navbar">
        <Container>
          {/* Left Side - Email */}
          <Navbar.Brand className="d-flex align-items-center gap-3">
            <a
              href="mailto:pranayagarwal1@gmail.com?subject=Inquiry%20from%20Website"
              className="highlight-link d-flex align-items-center"
            >
              <FontAwesomeIcon icon={faEnvelope} className="me-2 mail-icon" />
              pranayagarwal1@gmail.com
            </a>
          </Navbar.Brand>

          {/* Mobile Menu Toggle */}
          <Navbar.Toggle aria-controls="navbar-nav" />

          {/* Right Side - Nav Links */}
          <Navbar.Collapse id="navbar-nav">
            <Nav className="ms-auto align-items-center">
              <Nav.Link as={NavLink} to="/" end className="nav-link">
                Home
              </Nav.Link>
              <Nav.Link as={NavLink} to="/about" className="nav-link">
                About Me
              </Nav.Link>
              <Nav.Link as={NavLink} to="/portfolio" className="nav-link">
                Portfolio
              </Nav.Link>
              <Nav.Link as={NavLink} to="/blog" className="nav-link">
                Blog
              </Nav.Link>
              <Nav.Link
                as={NavLink}
                to="/contact"
                className="highlight-nav-link"
              >
                Contact
              </Nav.Link>

              {/* Schedule a Call Button + LinkedIn on right */}
              <div className="d-flex align-items-center ms-3 gap-3">
                <Button
                  as={NavLink}
                  to="/contact"
                  className="schedule-btn"
                >
                  Schedule a Call
                </Button>

                {/* LinkedIn Icon */}
                <a
                  href="https://www.linkedin.com/in/agarwal-pranay/"
                  target="_blank"
                  rel="noreferrer"
                  className="linkedin-icon-wrapper"
                >
                  <FontAwesomeIcon icon={faLinkedin} />
                </a>
              </div>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* 🔹 Floating Reach Out Button - Mobile Only, Visible on All Pages */}
      <Button
        as={NavLink}
        to="/contact"
        className="floating-cta mobile-only"
        variant="warning"
      >
        Reach Out
      </Button>
    </>
  );
}

export default Header;
