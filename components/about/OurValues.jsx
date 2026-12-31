"use client";

import { motion } from "framer-motion";

const values = [
  {
    number: "01",
    title: "Design Clarity",
    description:
      "Clear design communication and thoughtful planning help make project requirements easier to understand and coordinate.",
    symbol: "◫",
  },
  {
    number: "02",
    title: "Technical Precision",
    description:
      "Attention to technical details supports accurate drawings, consistent documentation, and informed design development.",
    symbol: "⌗",
  },
  {
    number: "03",
    title: "Functional Thinking",
    description:
      "Design decisions should consider how spaces, structures, and systems are intended to function.",
    symbol: "⌂",
  },
  {
    number: "04",
    title: "Collaborative Approach",
    description:
      "Coordination and clear communication are important throughout the design and documentation process.",
    symbol: "⌁",
  },
];

export default function OurValues() {
  return (
    <section className="about-values">
      <div className="container">
        <div className="about-values-layout">

          <motion.div
            className="about-values-heading"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="about-section-eyebrow">
              <span />
              WHAT GUIDES US
            </div>

            <h2>
              Principles Behind
              <span> Our Work.</span>
            </h2>

            <p>
              Our values reflect the way we think about design,
              technical development, and project communication.
              They provide a consistent direction throughout
              the design process.
            </p>

            <div className="about-values-note">
              <span>ILLINOIS ENGINEERING DESIGN</span>
              <span>DESIGN / ENGINEERING / DETAIL</span>
            </div>
          </motion.div>

          <div className="about-values-list">
            {values.map((item, index) => (
              <motion.article
                className="about-value-item"
                key={item.number}
                initial={{ opacity: 0, x: 35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.12,
                }}
              >
                <div className="about-value-number">
                  {item.number}
                </div>

                <div className="about-value-content">
                  <div className="about-value-title">
                    <h3>{item.title}</h3>
                    <span>{item.symbol}</span>
                  </div>

                  <p>{item.description}</p>
                </div>
              </motion.article>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}