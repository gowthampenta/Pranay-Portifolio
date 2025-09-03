import React, { useEffect } from "react";
import ContactForm from "../components/ContactForm";
import "../styles/Contact.css";

export default function Contact() {
  useEffect(() => {
    const ring = document.getElementById("ringSound");
    if (ring) {
      ring.volume = 0.35;
      ring.play().catch(() => {});
    }
  }, []);

  return (
    <main className="contact-page">
      <div className="contact-container">
        {/* Left Section */}
        <div className="contact-left">
          <h1 className="contact-title">Get in Touch</h1>
          <p className="contact-subtitle">
            Have a project in mind? Let’s connect and make it happen.
          </p>
          <ContactForm />
        </div>

        {/* Right Section */}
        <aside className="contact-right">
          <div className="contact-card">
            <img
              src="https://res.cloudinary.com/dzbev5zdy/image/upload/v1756834486/Contact_us_page_img_d54ggq.jpg"
              className="contact-image"
              alt="Pranay"
            />
            <h5 className="contact-name">Pranay Agarwal</h5>
            <p className="contact-email">
              Email:{" "}
              <a href="mailto:gowthampenta3@gmail.com" className="email-link">
                pranayagarwal1@gmail.com
              </a>
            </p>
          </div>
          
          <div className="contact-mute">
            <label className="mute-label">Ring sound</label>
            <button
              id="muteBtn"
              className="mute-btn"
              onClick={() => {
                const ring = document.getElementById("ringSound");
                if (!ring) return;
                if (ring.paused) {
                  ring.play().catch(() => {});
                } else {
                  ring.pause();
                  ring.currentTime = 0;
                }
              }}
            >
              Mute
            </button>
          </div>
        </aside>
      </div>

      {/* Ringing Audio */}
      <audio id="ringSound" src="/assets/ring.mp3" preload="auto"></audio>
    </main>
  );
}
