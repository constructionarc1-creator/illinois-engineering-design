"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function BlogArticle({ article, relatedArticles = [] }) {
  return (
    <main className="article-page">
      <section className="article-hero">
        <div className="article-container">
          <motion.div
            className="article-breadcrumb"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/blog">Journal</Link>
            <span>/</span>
            <span>{article.category}</span>
          </motion.div>

          <motion.div
            className="article-hero-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <span className="article-category">{article.category}</span>
            <h1>{article.title}</h1>
            <p>{article.introduction}</p>

            <div className="article-meta">
              <span>ILLINOIS ENGINEERING DESIGN</span>
              <span className="article-meta-divider" />
              <span>{article.readTime}</span>
            </div>
          </motion.div>

          <div className="article-hero-bottom">
            <span>DESIGN JOURNAL</span>
            <span>{article.number} / 05</span>
          </div>
        </div>
      </section>

      <section className="article-body-section">
        <div className="article-container article-layout">
          <aside className="article-sidebar">
            <span className="article-sidebar-label">IN THIS ARTICLE</span>
            <span className="article-sidebar-line" />
            <span>{article.sections.length} KEY TOPICS</span>
          </aside>

          <div className="article-content">
            <div className="article-opening">
              <span className="article-opening-mark">IE.</span>
              <p>{article.excerpt}</p>
            </div>

            {article.sections.map((section, index) => (
              <motion.section
                className="article-content-section"
                key={section.heading}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65 }}
              >
                <span className="article-section-number">
                  0{index + 1}
                </span>

                <h2>{section.heading}</h2>

                {section.paragraphs.map((paragraph, paragraphIndex) => (
                  <p key={paragraphIndex}>{paragraph}</p>
                ))}
              </motion.section>
            ))}

            <div className="article-conclusion">
              <span>FINAL THOUGHT</span>
              <p>{article.conclusion}</p>
            </div>

            <div className="article-back-link">
              <Link href="/blog">
                <span>←</span> Back to Journal
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* RELATED ARTICLES */}

      {relatedArticles.length > 0 && (
        <section className="related-articles">
          <div className="article-container">
            <div className="related-heading">
              <div>
                <span>CONTINUE EXPLORING</span>
                <h2>Related Perspectives</h2>
              </div>

              <Link href="/blog">View All Articles ↗</Link>
            </div>

            <div className="related-grid">
              {relatedArticles.map((related, index) => (
                <motion.article
                  className="related-card"
                  key={related.slug}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  whileHover={{ y: -7 }}
                >
                  <div className="related-card-top">
                    <span>{related.number}</span>
                    <span>IE.</span>
                  </div>

                  <div className="related-card-content">
                    <span>{related.category}</span>
                    <h3>{related.title}</h3>
                    <p>{related.excerpt}</p>
                  </div>

                  <Link href={`/blog/${related.slug}`}>
                    Read Article <span>↗</span>
                  </Link>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="article-cta">
        <div className="article-container article-cta-inner">
          <div>
            <span>HAVE A PROJECT IN MIND?</span>
            <h2>Let's create something well considered.</h2>
          </div>

          <Link href="/contact">
            Discuss Your Project <span>↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}