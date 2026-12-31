"use client";

import { motion } from "framer-motion";

const contactDetails = [
  {
    number: "01",
    title: "Project Inquiries",
    description:
      "Share your project requirements and let us understand the design support you need.",
    icon: "↗",
  },
  {
    number: "02",
    title: "Design Services",
    description:
      "Explore architectural design, structural engineering, CAD drafting and BIM support.",
    icon: "⌘",
  },
  {
    number: "03",
    title: "Service Area",
    description:
      "Professional design support for projects in Illinois, USA.",
    icon: "⌖",
  },
];

export default function ContactInformation() {
  return (
    <section className="contact-information">
      <div className="contact-information-inner">

        <motion.div
          className="contact-info-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="contact-section-label">CONNECT WITH OUR TEAM</span>

          <h2>
            Every Project
            <br />
            Begins with a <em>Conversation.</em>
          </h2>

          <p>
            Whether you have a defined project or are exploring your options,
            start by sharing a little about what you need.
          </p>
        </motion.div>

        <div className="contact-info-grid">
          {contactDetails.map((item, index) => (
            <motion.article
              className="contact-info-card"
              key={item.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              whileHover={{ y: -7 }}
            >
              <div className="contact-info-card-top">
                <span>{item.number}</span>
                <span className="contact-info-icon">{item.icon}</span>
              </div>

              <h3>{item.title}</h3>
              <p>{item.description}</p>

              <div className="contact-info-card-line" />
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}