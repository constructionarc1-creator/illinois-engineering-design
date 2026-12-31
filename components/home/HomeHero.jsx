
"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function HomeHero() {
  return (
    <section className="home-hero">

      <div className="hero-background" aria-hidden="true" />
      <div className="hero-blueprint" aria-hidden="true" />

      <div className="home-hero-inner container">
        <motion.div
          className="home-hero-content"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <div className="hero-eyebrow">
            <span />
            ARCHITECTURE · ENGINEERING · CONSTRUCTION
          </div>

          <h1>
            Building a Stronger
            <br />
            Tomorrow <span>Together.</span>
          </h1>

          <p className="hero-description">
            Innovative engineering solutions and thoughtful
            construction design, developed with precision,
            technical expertise, and vision.
          </p>

          <div className="hero-actions">
            <Link href="/services" className="hero-primary-btn">
              Explore Our Services <span>↗</span>
            </Link>

            <Link href="/contact" className="hero-secondary-btn">
              Discuss Your Project
            </Link>
          </div>

          <div className="hero-bottom-note">
            <span className="hero-note-line" />
            <p>DESIGN INTENT. ENGINEERING EXCELLENCE.</p>
          </div>
        </motion.div>
      </div>

      <div className="hero-image-caption">
        <span>01 / CONSTRUCTION & ENGINEERING</span>
        <span>BUILT AROUND PURPOSE</span>
      </div>

      <div className="hero-bottom-border" />
    </section>
  );
}
