"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function ServiceDetail({ service }) {
  if (!service) return null;

  const capabilities = Array.isArray(service.capabilities)
    ? service.capabilities
    : [];

  return (
    <main className="service-page">

      {/* SERVICE HERO */}
      <section className="service-page-hero">

        {/* Animated background */}
        <div className="service-page-hero-pattern" />

        <motion.div
          className="service-hero-glow"
          animate={{
            x: [0, -45, 0],
            y: [0, 35, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="service-hero-orbit service-hero-orbit-one"
          animate={{ rotate: 360 }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        <motion.div
          className="service-hero-orbit service-hero-orbit-two"
          animate={{ rotate: -360 }}
          transition={{
            duration: 45,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        <motion.div
          className="service-hero-gold-line"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.4, delay: 0.3 }}
        />

        <div className="service-page-hero-inner">

          <motion.div
            className="service-page-breadcrumb"
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Link href="/services">
              <span>←</span> All Services
            </Link>
          </motion.div>

          <div className="service-page-hero-content">

            <motion.div
              className="service-page-hero-text"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.16,
                    delayChildren: 0.2,
                  },
                },
              }}
            >

              <motion.div
                className="service-page-label"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <span>SERVICE {service.number}</span>
                <span className="service-page-label-line" />
                <span>ILLINOIS ENGINEERING DESIGN</span>
              </motion.div>

              <motion.h1
                variants={{
                  hidden: { opacity: 0, y: 35 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.8 }}
              >
                {service.title}
              </motion.h1>

              <motion.h2
                variants={{
                  hidden: { opacity: 0, y: 25 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                {service.category || "Engineering Design Solutions"}
              </motion.h2>

              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 25 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                {service.intro || service.shortDescription}
              </motion.p>

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <Link
                  href="/contact"
                  className="service-page-hero-button"
                >
                  Discuss Your Project
                  <span>↗</span>
                </Link>
              </motion.div>

            </motion.div>

            {/* Animated service number */}
            <motion.div
              className="service-page-hero-side"
              initial={{ opacity: 0, x: 70, scale: 0.85 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{
                duration: 1.1,
                delay: 0.45,
                ease: "easeOut",
              }}
            >
              <span className="service-page-side-number">
                {service.number}
              </span>

              <span className="service-page-side-caption">
                ENGINEERING
                <br />
                DESIGN SERVICES
              </span>

              <div className="service-page-side-line" />
            </motion.div>

          </div>

          <motion.div
            className="service-page-hero-footer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <span>PROFESSIONAL DESIGN SUPPORT</span>
            <span>ILLINOIS · USA</span>
          </motion.div>

        </div>
      </section>

      {/* SERVICE CAPABILITIES */}
      <section className="service-page-capabilities">

        <div className="service-page-capabilities-inner">

          <motion.div
            className="service-page-section-heading"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
          >
            <div>
              <span className="service-page-eyebrow">
                WHAT WE OFFER
              </span>

              <h2>Our Service Capabilities</h2>
            </div>

            <p>
              Explore the areas of support available within our{" "}
              {service.title.toLowerCase()} services.
            </p>
          </motion.div>

          <div className="service-page-card-grid">

            {capabilities.map((capability, index) => {
              const title =
                typeof capability === "string"
                  ? capability
                  : capability.title || capability.name || "";

              const description =
                typeof capability === "object"
                  ? capability.description || ""
                  : "";

              return (
                <motion.article
                  className="service-page-card"
                  key={`${service.slug}-${index}`}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.55,
                    delay: (index % 3) * 0.1,
                  }}
                  whileHover={{
                    y: -9,
                    transition: { duration: 0.3 },
                  }}
                >
                  <div className="service-page-card-top">

                    <span className="service-page-card-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="service-page-card-icon">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M6 12.5L10 16L18 8"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>

                  </div>

                  <h3>{title}</h3>

                  {description && <p>{description}</p>}

                  <div className="service-page-card-bottom">
                    <span />
                    <small>OUR CAPABILITIES</small>
                  </div>

                </motion.article>
              );
            })}

          </div>

        </div>
      </section>

      {/* PROJECT CTA */}
      <section className="service-page-bottom-cta">

        <div className="service-page-bottom-inner">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span>LET'S WORK TOGETHER</span>
            <h2>Have a Project in Mind?</h2>
            <p>
              Get in touch to discuss your design and engineering
              requirements.
            </p>
          </motion.div>

          <Link href="/contact">
            Start a Project <span>↗</span>
          </Link>

        </div>
      </section>

    </main>
  );
}