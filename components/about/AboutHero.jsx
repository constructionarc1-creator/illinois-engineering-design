"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function AboutHero() {
  return (
    <section className="about-hero">
      <div className="container">
        <div className="about-hero-inner">
          <motion.div
            className="about-hero-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="about-eyebrow">
              <span />
              ABOUT ILLINOIS ENGINEERING DESIGN
            </div>

            <h1>
              Thoughtful Design.
              <span> Engineering Clarity.</span>
            </h1>

            <p>
              We bring architectural design, engineering principles,
              and technical documentation together through a
              considered approach to the built environment.
            </p>

            <div className="about-hero-actions">
              <Link href="/services" className="about-primary-button">
                Explore Our Services <span>↗</span>
              </Link>

              <Link href="/contact" className="about-text-link">
                Get in Touch <span>↗</span>
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="about-hero-visual"
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="about-visual-top">
              <span>OUR DESIGN PHILOSOPHY</span>
              <span>01 / 03</span>
            </div>

            <div className="about-blueprint">
              <div className="blueprint-grid" />
              <div className="blueprint-frame">
                <div className="blueprint-building">
                  <div className="building-roof" />
                  <div className="building-floor building-floor-one" />
                  <div className="building-floor building-floor-two" />
                  <div className="building-floor building-floor-three" />
                  <div className="building-base" />
                </div>

                <div className="blueprint-measure measure-top">
                  <span />
                  <small>DESIGN</small>
                  <span />
                </div>

                <div className="blueprint-measure measure-side">
                  <span />
                  <small>DETAIL</small>
                  <span />
                </div>
              </div>
            </div>

            <div className="about-visual-bottom">
              <span>PLANNING / DESIGN / DOCUMENTATION</span>
              <span>ILLINOIS, USA</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}