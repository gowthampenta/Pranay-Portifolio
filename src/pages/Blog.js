import React from "react";
import "../styles/Blog.css";

export default function Blog() {
  return (
    <section className="blog">
      <div className="container">
        {/* Blog Title */}
        <div className="section-header">
          <h2 className="blog-heading">Blog</h2>
        </div>

        {/* Featured Blog */}
        <div className="blog-featured card-effect">
          <div className="blog-text">
            <h3>
              We didn’t just finish a program — we closed a defining chapter.
            </h3>
            <p>
              July 2024, out on the water, surrounded by people who challenged
              and inspired each other, we celebrated what we’d built, what we’d
              learned, and what comes next.
            </p>
          </div>
          <div className="blog-image featured-img">
            <img
              src="https://res.cloudinary.com/dzbev5zdy/image/upload/v1756832628/Blog_img_1_l0vxl1.jpg"
              alt="Defining Chapter"
              className="hover-image"
            />
          </div>
        </div>

        {/* Blog Items */}
        <div className="blog-grid">
          <div className="blog-item card-effect">
            <div className="blog-image img2">
              <img
                src="https://res.cloudinary.com/dzbev5zdy/image/upload/v1756832645/Blog_img_2_ngvdcv.png"
                alt="Student Loans"
                className="hover-image"
              />
            </div>
            <div className="blog-content">
              <h3>
                How I Paid Off My Student Loans Before Graduation – Featured on
                Chai & Coaching
              </h3>
              <p>
                In this conversation with Chai & Coaching, I share how I managed
                to pay off my student loans before graduating—from earning my
                MBA in the U.S. to settling in Canada. Real-world advice for
                international students to take control of their finances early.
              </p>
              <a
                href="https://www.youtube.com/watch?v=oph5_buhZ9A"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Watch Video
              </a>
            </div>
          </div>

          <div className="blog-item card-effect">
            <div className="blog-image img3">
              <img
                src="https://res.cloudinary.com/dzbev5zdy/image/upload/v1756832654/Blog_img_3_amd9fr.jpg"
                alt="CDAO Growth Engine"
                className="hover-image"
              />
            </div>
            <div className="blog-content">
              <h3>The Rise of the CDAO: Turning Data into a Growth Engine</h3>
              <p>
                As a data and product leader, I share how today’s CDAO role
                evolved into a growth-driving force, shaping strategies and
                aligning data with decision-making to unlock competitive
                advantage.
              </p>
              <a
                href="https://www.linkedin.com/pulse/evolution-chief-data-analytics-officer-cdao-unlocking-pranay-agarwal-hotzc/?trackingId=kdqbTIUwSJaiqSjynl3sbg%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                Know More
              </a>
            </div>
          </div>

          <div className="blog-item card-effect">
            <div className="blog-image img4">
              <img
                src=" https://res.cloudinary.com/dzbev5zdy/image/upload/v1756832699/Blog_img_4_dkzzxf.png"
                alt="H1B to Canada"
                className="hover-image"
              />
            </div>
            <div className="blog-content">
              <h3>
                From H1B to Canadian PR: My Journey from a U.S. MBA to Life in
                Canada
              </h3>
              <p>
                In this video, I share my journey—from pursuing an MBA in the
                U.S. to navigating the H1B visa system, and finally settling in
                Canada. Practical insights and tips for students exploring
                long-term residency.
              </p>
              <a
                href="https://www.youtube.com/watch?v=jq0sCkVRWG8"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Watch More
              </a>
            </div>
          </div>
        </div>

        {/* Personal Interests */}
        <div className="interests section-colored">
          <div className="section-header">
            <h3 className="interests-title">Personal Interests</h3>
          </div>
          <div className="interests-grid">
            <div className="interest-card">
              <img src="https://res.cloudinary.com/dzbev5zdy/image/upload/v1756832714/Blog_img_5_zcryju.png" alt="Adventure" />
              <h4>Adventure activities</h4>
              <p>Exploring outdoor adventures that fuel curiosity.</p>
            </div>
            <div className="interest-card">
              <img src="https://res.cloudinary.com/dzbev5zdy/image/upload/v1756832726/Blog_img_6_pja631.jpg" alt="Socializing" />
              <h4>Socializing</h4>
              <p>Valuing social connections and bonding with friends.</p>
            </div>
            <div className="interest-card">
              <img src="https://res.cloudinary.com/dzbev5zdy/image/upload/v1756832736/Blog_img_7_wxsis9.jpg" alt="Family Bonding" />
              <h4>Family bonding</h4>
              <p>Cherishing time with family that keeps life balanced.</p>
            </div>
            <div className="interest-card">
              <img src="https://res.cloudinary.com/dzbev5zdy/image/upload/v1756832748/Blog_img_8_ojk9hd.jpg" alt="Traveling" />
              <h4>Traveling</h4>
              <p>Enjoying new cultures and destinations for inspiration.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
