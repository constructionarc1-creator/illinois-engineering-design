
"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const services = [
  {
    number: "01",
    category: "PLANNING & DESIGN",
    title: "Architectural Design",
    description:
      "Architectural planning and design solutions shaped around functionality, spatial clarity, and project requirements.",
  },
  {
    number: "02",
    category: "STRUCTURAL SOLUTIONS",
    title: "Structural Engineering",
    description:
      "Structural design and engineering coordination focused on technical requirements and project performance.",
  },
  {
    number: "03",
    category: "SITE & INFRASTRUCTURE",
    title: "Civil Engineering",
    description:
      "Civil engineering planning and design support for site development and infrastructure requirements.",
  },
  {
    number: "04",
    category: "TECHNICAL DRAWING",
    title: "CAD Drafting",
    description:
      "Clear and detailed CAD drawings that communicate design intent and technical information.",
  },
  {
    number: "05",
    category: "DIGITAL COORDINATION",
    title: "BIM Modeling",
    description:
      "Building information modeling to support design visualization, coordination, and project documentation.",
  },
  {
    number: "06",
    category: "PROJECT DOCUMENTATION",
    title: "Technical Documentation",
    description:
      "Organized technical drawings and documentation to support project planning and development.",
  },
];

export default function ServicesOverview() {
  return (
    <section className="services-overview">
      <div className="container">

        <motion.div
          className="services-overview-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <div className="services-overview-eyebrow">
            <span />
            OUR EXPERTISE
          </div>

          <div className="services-heading-layout">
            <h2>
              Engineering & Design
              <span> Services.</span>
            </h2>

            <p>
              A considered range of design and engineering services
              to address the technical and creative needs of
              construction projects.
            </p>
          </div>
        </motion.div>

        <div className="services-overview-grid">
          {services.map((service, index) => (
            <motion.article
              className="overview-service-card"
              key={service.number}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
              }}
            >
              <div className="service-card-top">
                <span className="service-card-number">
                  {service.number}
                </span>

                <span className="service-card-category">
                  {service.category}
                </span>
              </div>

              <div className="service-card-divider">
                <span />
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <Link
                href="/services"
                className="service-card-link"
                aria-label={`Explore ${service.title} services`}
              >
                <span>Explore Service</span>
                <span className="service-card-arrow">↗</span>
              </Link>
            </motion.article>
          ))}
        </div>

        <div className="services-overview-bottom">
          <p>
            DESIGN KNOWLEDGE. TECHNICAL CLARITY. PROJECT FOCUS.
          </p>

          <Link href="/services" className="services-all-link">
            View All Services
            <span>↗</span>
          </Link>
        </div>

      </div>
    </section>
  );
}
