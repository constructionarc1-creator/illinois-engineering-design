"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const insights = [
  {
    number: "01",
    category: "ARCHITECTURAL DESIGN",
    title: "Thoughtful Design Begins with Better Planning.",
    description:
      "Explore the importance of spatial planning, functionality, and design decisions in creating considered architectural solutions.",
    footer: "DESIGN PRINCIPLES",
    symbol: "⌂",
  },
  {
    number: "02",
    category: "STRUCTURAL ENGINEERING",
    title: "Precision Is at the Heart of Every Structure.",
    description:
      "Understand how structural principles and technical coordination contribute to dependable building design.",
    footer: "ENGINEERING INSIGHT",
    symbol: "⌁",
  },
  {
    number: "03",
    category: "CAD & BIM",
    title: "Turning Design Ideas into Technical Clarity.",
    description:
      "Discover how digital modeling and accurate technical drawings support effective design communication.",
    footer: "DIGITAL DOCUMENTATION",
    symbol: "⌗",
  },
];

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 50,
  },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: index * 0.17,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function LatestInsights() {
  return (
    <section className="latest-insights">
      <div className="container">

        <motion.div
          className="insights-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="insights-eyebrow">
            <span />
            KNOWLEDGE & PERSPECTIVE
          </div>

          <div className="insights-heading-content">
            <h2>
              Ideas Behind
              <span> Better Design.</span>
            </h2>

            <p>
              Perspectives on architectural thinking,
              engineering principles, and the technical
              details that shape the built environment.
            </p>
          </div>
        </motion.div>

        <div className="insights-grid">
          {insights.map((item, index) => (
            <motion.article
              className={`insight-card insight-card-${index + 1}`}
              key={item.number}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{
                y: -9,
                transition: { duration: 0.35 },
              }}
            >
              <div className="insight-card-top">
                <span>{item.category}</span>
                <span className="insight-number">
                  {item.number}
                </span>
              </div>

              <div className="insight-symbol">
                {item.symbol}
              </div>

              <div className="insight-card-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <div className="insight-card-footer">
                <span>{item.footer}</span>

                <Link href="/blog">
                  Explore Insight
                  <span className="insight-arrow">↗</span>
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="insights-bottom">
          <span>THOUGHTFUL DESIGN. TECHNICAL PRECISION.</span>

          <Link href="/blog">
            Explore All Insights <span>↗</span>
          </Link>
        </div>

      </div>
    </section>
  );
}