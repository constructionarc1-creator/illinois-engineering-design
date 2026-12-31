
"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const expertise = [
  {
    number: "01",
    category: "ARCHITECTURAL DESIGN",
    title: "Spaces Designed with Purpose.",
    description:
      "Architectural planning and design focused on spatial functionality, thoughtful layouts, and the requirements of each project.",
    link: "Explore Architectural Design",
    color: "expertise-brown",
  },
  {
    number: "02",
    category: "STRUCTURAL ENGINEERING",
    title: "Strength Through Precision.",
    description:
      "Structural design solutions developed around stability, technical coordination, and the essential demands of building structures.",
    link: "Explore Structural Engineering",
    color: "expertise-blue",
  },
  {
    number: "03",
    category: "CAD & BIM",
    title: "Detail in Every Drawing.",
    description:
      "Technical drafting and digital modeling that support clear design communication, accurate documentation, and project coordination.",
    link: "Explore CAD & BIM",
    color: "expertise-gold",
  },
];

const headingVariants = {
  hidden: {
    opacity: 0,
    y: 35,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 65,
    scale: 0.96,
  },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.85,
      delay: index * 0.18,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const contentVariants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay: 0.2,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function FeaturedProjects() {
  return (
    <section className="design-expertise">
      <div className="container">

        <motion.div
          className="expertise-heading"
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="expertise-eyebrow">
            <span />
            WHAT WE DO
          </div>

          <div className="expertise-heading-content">
            <h2>
              Design Expertise.
              <span> Engineering Perspective.</span>
            </h2>

            <p>
              Integrated design capabilities that bring together
              architectural thinking, engineering principles,
              and technical precision.
            </p>
          </div>
        </motion.div>

        <div className="expertise-grid">
          {expertise.map((item, index) => (
            <motion.article
              className={`expertise-card ${item.color}`}
              key={item.number}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{
                y: -12,
                scale: 1.015,
                transition: {
                  duration: 0.35,
                  ease: "easeOut",
                },
              }}
            >
              <motion.div
                className="expertise-card-top"
                variants={contentVariants}
              >
                <span className="expertise-number">
                  {item.number}
                </span>

                <span className="expertise-category">
                  {item.category}
                </span>
              </motion.div>

              <motion.div
                className="expertise-card-content"
                variants={contentVariants}
              >
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </motion.div>

              <motion.div
                variants={contentVariants}
              >
                <Link href="/services" className="expertise-link">
                  {item.link}
                  <motion.span
                    whileHover={{ x: 6, y: -3 }}
                    transition={{ duration: 0.25 }}
                  >
                    ↗
                  </motion.span>
                </Link>
              </motion.div>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="expertise-bottom"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{
            duration: 0.7,
            delay: 0.25,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <span>THOUGHTFUL DESIGN. TECHNICAL CLARITY.</span>

          <Link href="/services">
            View All Services <span>↗</span>
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
