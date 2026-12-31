"use client";

import { motion } from "framer-motion";

export default function BlogHero() {
  return (
    <section className="journal-hero">
      <div className="journal-hero-inner">

        <motion.div
          className="journal-hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <span className="journal-kicker">
            THE ILLINOIS DESIGN JOURNAL
          </span>

          <h1>
            Thinking Beyond
            <br />
            <em>the Blueprint.</em>
          </h1>

          <p>
            A collection of ideas, technical perspectives and
            design knowledge exploring the disciplines behind
            the built environment.
          </p>

          <a href="#journal-featured" className="journal-explore">
            DISCOVER THE JOURNAL
            <span>↗</span>
          </a>
        </motion.div>

        <motion.div
          className="journal-hero-art"
          initial={{ opacity: 0, x: 35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="journal-art-label">FIG. 01 / DESIGN STUDY</div>

          <div className="journal-art-composition">
            <div className="journal-art-frame">
              <div className="journal-art-inner">
                <div className="journal-art-block block-one" />
                <div className="journal-art-block block-two" />
                <div className="journal-art-block block-three" />
                <div className="journal-art-line line-one" />
                <div className="journal-art-line line-two" />
                <div className="journal-art-circle" />
              </div>
            </div>

            <span className="journal-art-caption">
              FORM / FUNCTION / DETAIL
            </span>
          </div>

          <div className="journal-art-side">DESIGN IN PERSPECTIVE — 2026</div>
        </motion.div>

      </div>

      <div className="journal-hero-bottom">
        <span>ARCHITECTURE & ENGINEERING</span>
        <span>01 — KNOWLEDGE / INSIGHTS</span>
      </div>
    </section>
  );
}