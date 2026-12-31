
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function CompanyIntroduction() {
  return (
    <section className="company-intro">
      <div className="container company-intro-inner">

        {/* LEFT IMAGE */}
        <motion.div
          className="company-intro-visual"
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <div className="intro-gold-accent" />

          <div className="intro-image-card">
            <div className="intro-image-header">
              <span>ENGINEERING DESIGN</span>
              <span>01 / 06</span>
            </div>

            <div className="intro-image">
              <Image
                src="/images/company-introduction-visual.webp"
                alt="Structural steel building construction and engineering design"
                fill
                priority={false}
                sizes="(max-width: 760px) 100vw, 45vw"
              />
              <div className="intro-image-overlay" />
              <div className="intro-image-grid" />
            </div>

            <div className="intro-image-footer">
              <span>DESIGN · PLAN · BUILD</span>
              <span>ILLINOIS, USA</span>
            </div>
          </div>
        </motion.div>

        {/* RIGHT CONTENT */}
        <motion.div
          className="company-intro-content"
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <div className="intro-eyebrow">
            <span />
            WHO WE ARE
          </div>

          <h2>
            Thoughtful Design.
            <span> Stronger Foundations.</span>
          </h2>

          <p className="intro-lead">
            Every successful project begins with a clear understanding
            of its purpose, technical requirements, and possibilities.
          </p>

          <p className="intro-description">
            Illinois Engineering Design focuses on architectural and
            engineering design solutions that bring clarity to complex
            project requirements. Our approach combines thoughtful
            planning, technical coordination, and detailed documentation
            to support informed project development.
          </p>

          <Link href="/about" className="intro-link">
            Discover Our Approach
            <span>↗</span>
          </Link>

          <div className="intro-content-footer">
            <span className="intro-footer-number">01</span>
            <span className="intro-footer-line" />
            <span>DESIGN WITH PURPOSE. BUILD WITH CLARITY.</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
