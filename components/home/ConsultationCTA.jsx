"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function ConsultationCTA() {
  return (
    <section className="consultation-cta">
      <div className="container">
        <motion.div
          className="consultation-cta-inner"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="consultation-cta-content">
            <div className="consultation-eyebrow">
              <span />
              LET'S DISCUSS YOUR PROJECT
            </div>

            <h2>
              Have a Project
              <span> in Mind?</span>
            </h2>

            <p>
              From architectural concepts to engineering
              documentation, let's discuss your project
              requirements and explore the right design direction.
            </p>

            <Link href="/contact" className="consultation-button">
              Start a Conversation
              <span>↗</span>
            </Link>
          </div>

          <div className="consultation-cta-decoration">
            <div className="consultation-circle consultation-circle-one" />
            <div className="consultation-circle consultation-circle-two" />

            <div className="consultation-decoration-center">
              <span>IED</span>
              <div />
              <small>DESIGN WITH PURPOSE</small>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}