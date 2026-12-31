"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function ServiceCard({ service, index = 0 }) {
  return (
    <motion.article
      className={`service-detail-card service-card-${index % 3}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.75,
        delay: (index % 3) * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -8 }}
    >
      <div className="service-card-top">
        <span className="service-card-number">
          {service.number}
        </span>

        <span className="service-card-category">
          {service.category}
        </span>
      </div>

      <div className="service-card-main">
        <h3>{service.title}</h3>
        <p>{service.shortDescription}</p>
      </div>

      <div className="service-card-details">
        {service.capabilities.slice(0, 3).map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>

      <div className="service-card-footer">
        <Link href={`/services/${service.slug}`}>
          Explore Service
          <span>↗</span>
        </Link>
      </div>
    </motion.article>
  );
}