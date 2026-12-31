"use client";

import { motion } from "framer-motion";

export default function ContactHero() {
  return (
    <section className="contact-hero">
      <div className="contact-hero-pattern" />

      <div className="contact-hero-inner">

        <motion.div
          className="contact-hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="contact-hero-label">
            <span />
            GET IN TOUCH
          </span>

          <h1>
            Let's Discuss
            <br />
            Your Next <em>Project.</em>
          </h1>

          <p>
            Have a design or engineering requirement? Connect with our team
            to discuss your project and explore the right technical support.
          </p>

          <div className="contact-hero-bottom">
            <span>ILLINOIS ENGINEERING DESIGN</span>
            <span>PROFESSIONAL DESIGN SUPPORT</span>
          </div>
        </motion.div>

        <motion.div
          className="contact-hero-visual"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="contact-visual-circle circle-one" />
          <div className="contact-visual-circle circle-two" />

          <div className="contact-visual-center">
            <span>IE</span>
            <small>DESIGN · ENGINEERING</small>
          </div>

          <div className="contact-visual-caption">
            <span>01 / CONTACT</span>
            <span>LET'S CONNECT</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}