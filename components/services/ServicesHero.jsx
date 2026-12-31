"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function ServicesHero() {
  return (
    <section className="services-hero">
      <div className="container">
        <div className="services-hero-inner">

          <motion.div
            className="services-hero-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85 }}
          >
            <div className="services-eyebrow">
              <span />
              OUR SERVICES
            </div>

            <h1>
              Integrated Design.
              <span> Technical Excellence.</span>
            </h1>

            <p>
              Explore architectural design, structural engineering,
              CAD drafting, BIM modeling, and technical documentation
              developed around project requirements.
            </p>

            <div className="services-hero-actions">
              <Link href="#service-list" className="services-primary-btn">
                Explore Services <span>↗</span>
              </Link>

              <Link href="/contact" className="services-secondary-link">
                Discuss Your Project ↗
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="services-hero-panel"
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="services-panel-top">
              <span>DESIGN CAPABILITIES</span>
              <span>IED / 01</span>
            </div>

            <div className="services-panel-content">
              <div className="services-panel-circle">
                <div className="services-circle-inner">
                  <span>IED</span>
                  <small>DESIGN & ENGINEERING</small>
                </div>
              </div>

              <div className="services-panel-line line-one" />
              <div className="services-panel-line line-two" />

              <span className="services-panel-label label-one">
                ARCHITECTURE
              </span>
              <span className="services-panel-label label-two">
                ENGINEERING
              </span>
              <span className="services-panel-label label-three">
                DOCUMENTATION
              </span>
            </div>

            <div className="services-panel-bottom">
              <span>PLANNING / DESIGN / DETAIL</span>
              <span>ILLINOIS, USA</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}