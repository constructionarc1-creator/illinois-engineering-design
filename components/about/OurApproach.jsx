"use client";

import { motion } from "framer-motion";

const principles = [
  {
    number: "01",
    title: "Understand",
    description:
      "Understanding project objectives, scope, requirements, and the considerations that guide the design process.",
  },
  {
    number: "02",
    title: "Develop",
    description:
      "Developing architectural and engineering concepts with attention to functionality and technical requirements.",
  },
  {
    number: "03",
    title: "Coordinate",
    description:
      "Bringing design details and technical information together to support consistency across project documentation.",
  },
  {
    number: "04",
    title: "Document",
    description:
      "Preparing organized drawings and technical information aligned with the defined project scope.",
  },
];

export default function OurApproach() {
  return (
    <section className="about-approach">
      <div className="container">
        <motion.div
          className="about-approach-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="about-section-eyebrow">
            <span />
            HOW WE APPROACH DESIGN
          </div>

          <h2>
            A Structured Process.
            <span> A Clearer Direction.</span>
          </h2>

          <p>
            A considered process helps connect project understanding,
            design development, technical coordination, and
            documentation.
          </p>
        </motion.div>

        <div className="about-approach-grid">
          {principles.map((item, index) => (
            <motion.article
              className="about-approach-card"
              key={item.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: index * 0.13,
              }}
              whileHover={{ y: -8 }}
            >
              <div className="about-approach-card-top">
                <span>{item.number}</span>
                <span className="about-approach-symbol">↗</span>
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <div className="about-approach-card-bottom">
                <span>PROCESS STAGE</span>
                <span>{item.number} / 04</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}