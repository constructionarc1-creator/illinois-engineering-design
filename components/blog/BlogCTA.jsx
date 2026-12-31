"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function BlogCTA() {
  return (
    <section className="journal-cta">
      <motion.div
        className="journal-cta-inner"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="journal-kicker">LET'S MOVE IDEAS FORWARD</span>

        <h2>
          Have a Project
          <br />
          in <em>Mind?</em>
        </h2>

        <p>
          Start a conversation about your architectural
          and engineering design requirements.
        </p>

        <Link href="/contact" className="journal-cta-link">
          DISCUSS YOUR PROJECT
          <span>↗</span>
        </Link>
      </motion.div>
    </section>
  );
}