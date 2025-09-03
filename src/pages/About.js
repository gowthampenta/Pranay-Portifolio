import React from "react";
import { motion } from "framer-motion";
import "../styles/About.css";

export default function About() {
  // Staggered entrance + small lift effects
  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.06 } },
  };
  const fadeUp = {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };
  const imgHover = { scale: 1.03, y: -6, transition: { duration: 0.28 } };
  const cardHover = { scale: 1.02, y: -8, transition: { duration: 0.28 } };

  return (
    <main className="about-page">
      {/* HERO */}
      <motion.section
        className="about-hero section glass"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={container}
      >
        <div className="container hero-grid">
          <motion.div className="hero-text" variants={fadeUp}>
            <span className="chip">About Me</span>

            {/* made separate wrapper so they don't merge */}
            <div className="hero-title-wrap">
              <h2 className="title-lg">The Beginnings</h2>
              <p className="hero-lead">
                Let’s be honest — no kid dreams of becoming a product, data and AI specialist.
                Astronaut? Sure. Rockstar? Obviously. But “someone who builds predictive models to guide
                executive decisions”? Not so much.
                Mine started, quite unexpectedly, with a broken school computer lab, a stack of Excel
                sheets, and an urge to figure out why nothing worked the way it was supposed to. That tiny
                itch — to untangle messy problems — turned into a full-blown obsession.
                Fast forward a few years, and I was neck-deep in Python scripts, SQL queries, and enough
                post-it notes to wallpaper a small house. Somewhere along the way, I realized: I didn’t just
                like finding answers. I liked asking the right questions even more.
              </p>
            </div>
          </motion.div>

          <motion.div className="hero-media" variants={fadeUp}>
            <motion.img
              src="https://res.cloudinary.com/dzbev5zdy/image/upload/v1756809444/about_me_pranav_4_mpa4bw.jpg"
              alt="About Hero"
              className="hero-img neon-shadow"
              whileHover={imgHover}
              loading="lazy"
              draggable="false"
            />
          </motion.div>
        </div>
      </motion.section>

      {/* NUTSHELL */}
      <motion.section
        className="about-nutshell section"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
      >
        <div className="container nutshell-grid">
          <motion.div className="nutshell-text" variants={fadeUp}>
            <span className="chip small">Me in a Nutshell</span>
            <p>
            I’m a Product Person and AI nerd who accidentally turned curiosity into a career. I’ve lived,
            studied
            and worked in 7 countries across 3 continents countries, built things with data, broke a few
            dashboards, and
            somehow made it all look intentional.
            Most of my job involves turning chaos into clarity, asking “why” too many times, and making
            charts that actually mean something.
            When I’m not doing that, I’m upside down in a yoga pose, trying to keep my plants alive, or
            quietly judging poorly labeled pie charts.
            </p>
           
          </motion.div>

          <motion.div className="nutshell-media" variants={fadeUp}>
            <motion.img
              src="https://res.cloudinary.com/dzbev5zdy/image/upload/v1756809451/about_me_pranav_5_e7fh6i.jpg"
              alt="Me in a Nutshell"
              className="nutshell-img card-border"
              whileHover={imgHover}
              loading="lazy"
              draggable="false"
            />
          </motion.div>
        </div>
      </motion.section>

      {/* QUICK FACTS */}
      <motion.section
        className="quick-facts section"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
      >
        <div className="container">
          <span className="chip small">Quick Facts</span>

          <div className="facts-grid">
            <motion.img
              src="https://res.cloudinary.com/dzbev5zdy/image/upload/v1756809462/about_me_pranav_6_qyrp4b.jpg"
              alt="Fact 1"
              className="fact-img glass-card"
              whileHover={imgHover}
              loading="lazy"
              draggable="false"
            />
            <motion.img
              src="https://res.cloudinary.com/dzbev5zdy/image/upload/v1756809473/about_me_pranav_7_tqu9qa.jpg"
              alt="Fact 2"
              className="fact-img glass-card"
              whileHover={imgHover}
              loading="lazy"
              draggable="false"
            />
            <motion.img
              src="https://res.cloudinary.com/dzbev5zdy/image/upload/v1756809500/about_me_pranav_8_udn2zw.jpg"
              alt="Fact 3"
              className="fact-img glass-card"
              whileHover={imgHover}
              loading="lazy"
              draggable="false"
            />
          </div>

          <motion.div className="hometown section-block" variants={fadeUp}>
            <h3 className="block-title">Home Town — Toronto, Ontario, Canada</h3>
            <p>
              Based in Toronto, Ontario, I bring a global perspective to data AI and product while staying grounded in Canada’s vibrant tech ecosystem. With years of experience helping organizations—from startups to Fortune 500s—make smarter, data-driven decisions, I combine strategic insight with real-world impact. Whether I’m building AI-driven models or aligning product roadmaps, I take pride in delivering solutions that matter—locally and worldwide.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* SPECIALTIES */}
      <motion.section
        className="specialties section"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="container card-grid">
          <motion.div className="card futuristic card-1" whileHover={cardHover} variants={fadeUp}>
            <img
              src="https://res.cloudinary.com/dzbev5zdy/image/upload/v1756809517/about_me_pranav_9_b68amg.jpg"
              alt="Specialties"
              className="card-img"
              loading="lazy"
            />
            <h4>Specialties</h4>
            <p>Turning messy ideas into clear strategies — it satisfies both my
               inner builder and my need for things to make logical sense (at all
               times).
               Hobbies
               Lifting my own bodyweight, plating like a MasterChef finalist (minus
               the drama), and feeding friends meals they think I ordered in. I
               didn’t. I’m just that good.</p>
          </motion.div>

          <motion.div className="card futuristic card-2" whileHover={cardHover} variants={fadeUp}>
            <img
              src="https://res.cloudinary.com/dzbev5zdy/image/upload/v1756809530/about_me_pranav_10_wkydlj.jpg"
              alt="Favourite Pastime"
              className="card-img"
              loading="lazy"
            />
            <h4>Favourite Pastime</h4>
            <p>My ideal day? BBQ tongs in one hand, beer in the other, surrounded by laughter and the occasional burnt cottage cheese sausage.</p>
          </motion.div>

          <motion.div className="card futuristic card-3" whileHover={cardHover} variants={fadeUp}>
            <img
              src="https://res.cloudinary.com/dzbev5zdy/image/upload/v1756809577/about_me_pranav_11_lfvryw.jpg"
              alt="If I Weren’t a Strategist"
              className="card-img"
              loading="lazy"
            />
            <h4>If I Weren’t a Strategist</h4>
            <p>If I weren’t a strategist, I’d be reverse-engineering cities or building tiny houses in the woods—maybe both. I’ve always been drawn to systems that shape human experience, whether it’s urban networks or minimalist living. For me, it’s all about solving meaningful problems with empathy and intention.</p>
          </motion.div>
        </div>
      </motion.section>

      {/* EDUCATION */}
      <motion.section className="education section" variants={container} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <div className="container edu-grid">
          <motion.div className="edu-card section-block" variants={fadeUp}>
            <img src="https://res.cloudinary.com/dzbev5zdy/image/upload/v1756809591/about_me_pranav_12_zouj4v.png" alt="Harvard" className="edu-img" loading="lazy" />
            <h4>Harvard Business School</h4>
            <p>Completed the Programme for Leadership Development at Harvard Business School with a focus on business, strategy, product, digitization, and AI. Awarded a scholarship from the HBS Fund for Leadership and Innovation.</p>
          </motion.div>

          <motion.div className="edu-card section-block" variants={fadeUp}>
            <img src="https://res.cloudinary.com/dzbev5zdy/image/upload/v1756809603/about_me_pranav_13_u0rxgc.jpg" alt="Iowa" className="edu-img" loading="lazy" />
            <h4>University of Iowa</h4>
            <p>Earned an MBA in Business & Data Analytics from the University of Iowa with a 96% scholarship (MBA India Award). Served as Graduate Assistant in Admissions and Social Media Marketing, and actively contributed as a Student Leader, Advisory Board Member, and Prodigy Finance Ambassador.</p>
          </motion.div>

          <motion.div className="edu-card section-block" variants={fadeUp}>
            <img src="https://res.cloudinary.com/dzbev5zdy/image/upload/v1756809616/about_me_pranav_14_fgc1np.jpg" alt="JNTU" className="edu-img" loading="lazy" />
            <h4>JNTU</h4>
            <p>Completed a Bachelor’s degree in Computer Science Engineering from Jawaharlal Nehru Technological University, graduated among the top three students in a class of 480. During this time, founded Ignite Ourselves, a student-led organization.</p>
          </motion.div>
        </div>
      </motion.section>

      {/* JOURNEY */}
      <motion.section className="journey section" variants={container} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <div className="container">
          <span className="chip small">How I Got Into Product Strategy, AI & ML</span>
          <motion.p className="journey-copy" variants={fadeUp}>
           I started off like many others — with a Computer Science degree
           and a dream to build things that mattered. Over time, “things”
          turned into products, “mattered” turned into measurable impact on improving human lives, and
          my curiosity turned into a full-time career in analytics and product
          strategy.
          From working at Fortune 120 companies like IBM and Broadcom, to
          helping a Canadian tech company raise $120 million in growth
           capital, I’ve always sat at the crossroads of data, decisions, and
           direction.
           And while spreadsheets and dashboards are fun (yes, really), what
           drives me is making data useful — not just accurate. I care about
           the so what — the part where data gets translated into a smarter
           product, a better user experience, or a more strategic business
           move.
           Add a pinch of AI, a few predictive models, and some generative
          experimentation — and you’ve got my happy place.
          </motion.p>

          <div className="journey-images">
            <motion.img src="https://res.cloudinary.com/dzbev5zdy/image/upload/v1756809654/about_me_pranav_15_jp8u8e.jpg" alt="Journey 1" className="journey-img card-border" whileHover={imgHover} loading="lazy" />
            <motion.img src="https://res.cloudinary.com/dzbev5zdy/image/upload/v1756809668/about_me_pranav_16_tslrr0.jpg" alt="Journey 2" className="journey-img card-border" whileHover={imgHover} loading="lazy" />
            <motion.img src="https://res.cloudinary.com/dzbev5zdy/image/upload/v1756809682/about_me_pranav_17_pvoabr.jpg" alt="Journey 3" className="journey-img card-border" whileHover={imgHover} loading="lazy" />
          </div>
        </div>
      </motion.section>

      {/* CURRENT ROLE */}
      <motion.section className="current-role section" variants={container} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <div className="container">
          <h3 className="section-heading">What I’m Doing Now</h3>
          <motion.p variants={fadeUp}>
            I lead AI Innovation & Enterprise Analytics at ATB Financial, a $40B
institution. I’ve built automation that hit 98% efficiency gains, scaled
enterprise data systems, and turned machine learning into business
outcomes (not just PowerPoint slides).
I also sit on the Harvard Business Review Advisory Council,
because let’s be honest — learning never stops.
Oh, and once upon a time, I started a school in India. It ran for 13
years. Still proud of that one.
          </motion.p>
          <motion.img src="https://res.cloudinary.com/dzbev5zdy/image/upload/v1756809696/about_me_pranav_18_jqrtlv.png" alt="current role" className="doing-img neon-border" variants={fadeUp} />
        </div>
      </motion.section>

      {/* YOGA */}
      <motion.section className="yoga section" variants={container} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <div className="container yoga-grid">
          <div>
            <h3 className="section-heading">The Yoga of It All</h3>
            <p>I meditate. I stretch. I breathe through stakeholder meetings.
Yoga isn’t just a wellness thing — it’s my mental operating
system. It helps me see patterns, stay curious, and actually listen.
It’s probably why I lead with calm, especially when the data’s messy
or the strategy’s unclear.
Curiosity. Empower. Impact. That’s the mantra — on and off the</p>
          </div>
          <motion.video
            src="https://res.cloudinary.com/dzbev5zdy/video/upload/v1756809731/about_me_pranav_20_video_jelt4j.mp4"
            controls
            className="yoga-video card-border"
            whileHover={imgHover}
          />
        </div>
      </motion.section>

      {/* BOOKS */}
      <motion.section className="books section" variants={container} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <div className="container">
          <h3 className="section-heading">Takeaways from the Ride — Recommended Books</h3>
          <div className="books-grid">
            <motion.img src="https://res.cloudinary.com/dzbev5zdy/image/upload/v1756807949/about_me_pranav_book_1_hrgycj.jpg" alt="book1" className="book-img" whileHover={imgHover} />
            <motion.img src="https://res.cloudinary.com/dzbev5zdy/image/upload/v1756807958/about_me_pranav_book_2_pmwdad.jpg" alt="book2" className="book-img" whileHover={imgHover} />
            <motion.img src="https://res.cloudinary.com/dzbev5zdy/image/upload/v1756807967/about_me_pranav_book_3_iv3vin.jpg" alt="book3" className="book-img" whileHover={imgHover} />
          </div>
        </div>
      </motion.section>

      {/* LESSONS */}
      <motion.section className="lessons section" variants={container} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <div className="container">
          <h3 className="section-heading">Lessons from the Field</h3>
          <ul>
            <li>Start with people, not platforms</li>
            <li>Insight is useless unless it’s acted on</li>
            <li>AI is only as smart as your questions</li>
            <li>Never underestimate a team that shares memes and metrics</li>
            <li>Quiet leadership speaks the loudest</li>
          </ul>
        </div>
      </motion.section>
    </main>
  );
}
