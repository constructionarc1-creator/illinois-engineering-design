"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Understanding the Project",
    description:
      "We begin by understanding project objectives, design requirements, scope, and the key considerations that shape the work.",
  },
  {
    number: "02",
    title: "Design Development",
    description:
      "Design concepts and technical solutions are developed with attention to functionality, coordination, and project requirements.",
  },
  {
    number: "03",
    title: "Technical Coordination",
    description:
      "Architectural and engineering details are reviewed and coordinated to support clarity and consistency across project documentation.",
  },
  {
    number: "04",
    title: "Documentation & Delivery",
    description:
      "The process concludes with organized drawings and technical documentation prepared around the agreed project scope.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function OurApproach() {
  return (
    <section className="our-approach">
      <div className="container">

        <motion.div
          className="approach-header"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="approach-eyebrow">
            <span />
            OUR APPROACH
          </div>

          <div className="approach-heading-content">
            <h2>
              A Considered Process.
              <span> Clear Design Direction.</span>
            </h2>

            <p>
              Every project benefits from a structured approach
              that connects early planning with thoughtful design
              development and technical documentation.
            </p>
          </div>
        </motion.div>

        <motion.div
          className="approach-process"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {steps.map((step, index) => (
            <motion.article
              className="approach-step"
              key={step.number}
              variants={itemVariants}
              whileHover={{
                y: -7,
                transition: { duration: 0.3 },
              }}
            >
              <div className="approach-step-top">
                <span className="approach-number">
                  {step.number}
                </span>

                <span className="approach-step-line" />
              </div>

              <div className="approach-step-content">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>

              <div className="approach-step-footer">
                <span>STEP {step.number}</span>
                <span className="approach-step-arrow">↗</span>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          className="approach-bottom"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span>FROM PROJECT UNDERSTANDING TO TECHNICAL CLARITY.</span>
        </motion.div>

      </div>
    </section>
  );
}