"use client";

import { motion } from "framer-motion";

export default function BlogFeature() {
  return (
    <section className="journal-feature">
      <div className="journal-feature-inner">

        <motion.div
          className="journal-feature-visual"
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="feature-visual-top">
            <span>DESIGN STUDY</span>
            <span>001 / 2026</span>
          </div>

          <div className="feature-visual-drawing">
            <div className="feature-drawing-outer">
              <div className="feature-drawing-inner">
                <div />
                <div />
                <div />
              </div>
            </div>

            <span className="feature-drawing-label">PLAN / SECTION / DETAIL</span>
          </div>

          <div className="feature-visual-bottom">
            <span>ARCHITECTURAL THINKING</span>
            <span>IE JOURNAL</span>
          </div>
        </motion.div>

        <motion.div
          className="journal-feature-content"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="journal-kicker">FEATURED PERSPECTIVE</span>

          <h2>
            Design Begins
            <br />
            with <em>Intention.</em>
          </h2>

          <p>
            Every successful design process begins with a clear
            understanding of purpose, context and requirements.
            Thoughtful decisions at the early stages help shape
            the direction of the entire project.
          </p>

          <div className="feature-divider" />

          <span className="feature-note">
            ARCHITECTURE / DESIGN THINKING
          </span>
        </motion.div>

      </div>
    </section>
  );
}