"use client";

import { motion } from "framer-motion";

export default function CompanyIntroduction() {
  return (
    <section className="about-introduction">
      <div className="container">
        <div className="about-intro-grid">

          <motion.div
            className="about-intro-label"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="about-intro-line" />
            <span>WHO WE ARE</span>
            <small>ILLINOIS ENGINEERING DESIGN</small>
          </motion.div>

          <motion.div
            className="about-intro-content"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85 }}
          >
            <h2>
              Bringing Design Thinking
              <span> and Engineering Principles Together.</span>
            </h2>

            <p className="about-intro-lead">
              Illinois Engineering Design focuses on the relationship
              between architectural design, engineering considerations,
              and clear technical documentation.
            </p>

            <p>
              Our approach is centered on understanding project
              requirements and translating them into considered
              design solutions. From spatial planning to technical
              drawings, each aspect of the process is approached
              with attention to functionality, coordination,
              and clarity.
            </p>

            <div className="about-intro-bottom">
              <span>DESIGN WITH PURPOSE</span>
              <span>ENGINEERING WITH CLARITY</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}