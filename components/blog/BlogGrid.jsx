"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const articles = [
  {
    number: "01",
    category: "ARCHITECTURAL DESIGN",
    title: "The Thinking Behind Functional Architectural Spaces",
    description:
      "Explore how thoughtful planning, spatial organization, and design intent contribute to meaningful architectural solutions.",
    slug: "functional-architectural-spaces",
  },
  {
    number: "02",
    category: "STRUCTURAL ENGINEERING",
    title: "The Relationship Between Structure and Design",
    description:
      "Understand how structural considerations support architectural concepts and contribute to coordinated design development.",
    slug: "structure-and-design",
  },
  {
    number: "03",
    category: "CAD & TECHNICAL DRAFTING",
    title: "Clarity and Precision in Technical Documentation",
    description:
      "Discover the role of accurate drafting and organized documentation in communicating design information.",
    slug: "technical-documentation",
  },
  {
    number: "04",
    category: "BUILDING INFORMATION MODELING",
    title: "A More Coordinated Approach Through BIM",
    description:
      "Learn how building information modeling supports collaboration and coordination across design disciplines.",
    slug: "coordinated-approach-through-bim",
  },
  {
    number: "05",
    category: "DESIGN DEVELOPMENT",
    title: "Moving from Design Concepts to Developed Solutions",
    description:
      "A closer look at the process of developing initial design ideas into coordinated technical solutions.",
    slug: "design-concept-to-solutions",
  },
];

export default function BlogGrid() {
  return (
    <section className="journal-articles">
      <div className="journal-container">
        <motion.div
          className="journal-articles-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <span className="journal-eyebrow">EXPLORE OUR JOURNAL</span>
            <h2>Ideas, Insights & Perspectives</h2>
          </div>

          <p>
            Perspectives on architectural design, engineering practices, and
            the technical thinking behind better-built environments.
          </p>
        </motion.div>

        <div className="journal-card-grid">
          {articles.map((article, index) => (
            <motion.article
              className="journal-article-card"
              key={article.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: index * 0.12 }}
              whileHover={{ y: -8 }}
            >
              <div className="journal-card-top">
                <span className="journal-card-number">
                  {article.number}
                </span>
                <span className="journal-card-mark">IE.</span>
              </div>

              <div className="journal-card-content">
                <span className="journal-card-category">
                  {article.category}
                </span>

                <h3>{article.title}</h3>

                <p>{article.description}</p>
              </div>

              <div className="journal-card-footer">
                <Link href={`/blog/${article.slug}`}>
                  Read Article <span>↗</span>
                </Link>
                <span className="journal-card-line" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}