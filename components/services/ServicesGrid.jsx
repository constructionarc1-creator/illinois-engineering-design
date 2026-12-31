"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { services } from "@/data/services";

function TechnicalDiagram({ slug }) {
  const gridLines = (
    <g className="drawing-grid">
      {Array.from({ length: 9 }).map((_, i) => (
        <line
          key={`v-${i}`}
          x1={40 + i * 55}
          y1="20"
          x2={40 + i * 55}
          y2="320"
        />
      ))}
      {Array.from({ length: 7 }).map((_, i) => (
        <line
          key={`h-${i}`}
          x1="25"
          y1={35 + i * 45}
          x2="495"
          y2={35 + i * 45}
        />
      ))}
    </g>
  );

  const diagrams = {
    "architectural-design": (
      <>
        <g className="drawing-structure">
          <path d="M90 65 H420 V275 H90 Z" />
          <path d="M90 175 H420 M250 65 V275" />
          <path d="M135 65 V125 H205 V65" />
          <path d="M295 175 V245 H370 V175" />
          <path d="M90 125 H205 M295 245 H420" />
          <path d="M205 125 L250 175 M295 175 L250 125" />
          <path d="M135 175 V275 M370 65 V175" />
        </g>
        <g className="drawing-details">
          <path d="M65 65 V275 M55 65 H75 M55 275 H75" />
          <path d="M90 295 H420 M90 285 V305 M420 285 V305" />
          <circle cx="250" cy="175" r="5" />
        </g>
      </>
    ),

    "structural-engineering": (
      <>
        <g className="drawing-structure">
          <path d="M100 270 V80 H420 V270" />
          <path d="M100 145 H420 M100 210 H420" />
          <path d="M180 80 V270 M260 80 V270 M340 80 V270" />
          <path d="M100 80 L180 145 L260 80 L340 145 L420 80" />
          <path d="M100 145 L180 210 L260 145 L340 210 L420 145" />
          <path d="M80 270 H440 M90 280 H430" />
          <path d="M180 145 L180 210 M340 145 L340 210" />
        </g>
        <g className="drawing-details">
          <path d="M100 55 V35 H420 V55" />
          <path d="M180 290 V310 M340 290 V310" />
          <circle cx="180" cy="145" r="5" />
          <circle cx="340" cy="210" r="5" />
        </g>
      </>
    ),

    "cad-drafting": (
      <>
        <g className="drawing-structure">
          <path d="M105 70 H405 V270 H105 Z" />
          <path d="M105 170 H405 M255 70 V270" />
          <path d="M145 70 V125 H215 V70" />
          <path d="M295 170 V235 H365 V170" />
          <path d="M105 125 H215 M295 235 H405" />
          <path d="M145 170 V270 M365 70 V170" />
        </g>
        <g className="drawing-details">
          <path d="M105 45 V30 H405 V45" />
          <path d="M105 290 V310 H405 V290" />
          <path d="M85 70 H65 V270 H85" />
          <path d="M95 55 L105 65 M395 55 L405 65" />
          <circle cx="255" cy="170" r="5" />
        </g>
      </>
    ),

    "bim-modeling": (
      <>
        <g className="drawing-structure">
          <path d="M105 125 L260 45 L415 125 L260 205 Z" />
          <path d="M105 125 V245 L260 320 V205" />
          <path d="M415 125 V245 L260 320" />
          <path d="M180 85 L335 165 V285" />
          <path d="M260 45 V165 M180 165 V285" />
          <path d="M105 185 L260 265 L415 185" />
          <path d="M180 85 V205 L335 285" />
          <path d="M335 165 L415 125" />
          <path d="M260 165 L335 125" />
        </g>
        <g className="drawing-details">
          <circle cx="260" cy="45" r="5" />
          <circle cx="105" cy="245" r="5" />
          <circle cx="415" cy="245" r="5" />
          <circle cx="335" cy="165" r="5" />
        </g>
      </>
    ),

    "technical-documentation": (
      <>
        <g className="drawing-structure">
          <path d="M85 55 H300 V280 H85 Z" />
          <path d="M320 55 H435 V155 H320 Z" />
          <path d="M320 175 H435 V280 H320 Z" />
          <path d="M110 85 H275 M110 110 H245 M110 135 H275" />
          <path d="M110 160 H230 M110 195 H275 M110 220 H245" />
          <path d="M110 245 H275" />
          <path d="M340 80 H415 M340 100 H400" />
          <path d="M340 200 H415 M340 220 H400" />
          <path d="M340 125 H415 M340 245 H415" />
        </g>
        <g className="drawing-details">
          <path d="M85 35 H300 M85 25 V45 M300 25 V45" />
          <path d="M65 55 V280 M55 55 H75 M55 280 H75" />
          <circle cx="275" cy="220" r="5" />
        </g>
      </>
    ),

    "design-coordination": (
      <>
        <g className="drawing-structure">
          <path d="M100 90 H420 V250 H100 Z" />
          <path d="M100 170 H420 M260 90 V250" />
          <path d="M100 90 L260 170 L420 90" />
          <path d="M100 250 L260 170 L420 250" />
          <path d="M180 90 V250 M340 90 V250" />
          <path d="M100 130 H420 M100 210 H420" />
          <path d="M180 130 L260 170 L340 130" />
          <path d="M180 210 L260 170 L340 210" />
        </g>
        <g className="drawing-details">
          <circle cx="100" cy="90" r="6" />
          <circle cx="420" cy="90" r="6" />
          <circle cx="260" cy="170" r="7" />
          <circle cx="100" cy="250" r="6" />
          <circle cx="420" cy="250" r="6" />
          <path d="M260 170 L260 40 M245 40 H275" />
        </g>
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 520 340"
      role="img"
      aria-label={`${slug.replaceAll("-", " ")} technical illustration`}
    >
      {gridLines}
      {diagrams[slug] || diagrams["architectural-design"]}
    </svg>
  );
}

export default function ServicesGrid() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = services[activeIndex];

  if (!activeService) return null;

  return (
    <section className="service-showcase">
      <div className="service-showcase-container">

        <motion.div
          className="service-showcase-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="service-showcase-eyebrow">
            WHAT WE DO
          </span>

          <h2>
            Design expertise for
            <span> built environments.</span>
          </h2>

          <p>
            Explore our range of architectural and engineering design
            disciplines, developed around clarity, coordination, and
            thoughtful technical execution.
          </p>
        </motion.div>

        <motion.div
          className="service-showcase-layout"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* SERVICE NAVIGATION */}

          <div className="service-showcase-nav">
            <span className="service-nav-label">
              OUR DISCIPLINES
            </span>

            {services.map((service, index) => (
              <button
  key={service.slug}
  className={`service-nav-item ${
    activeIndex === index ? "active" : ""
  }`}
  onMouseEnter={() => setActiveIndex(index)}
  onFocus={() => setActiveIndex(index)}
  onClick={() => setActiveIndex(index)}
  aria-pressed={activeIndex === index}
>
                <span className="service-nav-number">
                  {service.number}
                </span>

                <span className="service-nav-title">
                  {service.title}
                </span>

                <span className="service-nav-arrow">
                  ↗
                </span>
              </button>
            ))}

            <div className="service-nav-footer">
              <span>ILLINOIS ENGINEERING DESIGN</span>
              <span>01 — 06</span>
            </div>
          </div>

          {/* SELECTED SERVICE */}

          <div className="service-showcase-main">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.slug}
                className="service-showcase-content"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
              >

                {/* TECHNICAL DIAGRAM */}

                <div className="service-technical-visual">
                  <div className="technical-visual-top">
                    <span>TECHNICAL DESIGN SERIES</span>
                    <span>{activeService.number} / 06</span>
                  </div>

                  <div className="technical-drawing">
                    <div className="drawing-frame">
                      <TechnicalDiagram slug={activeService.slug} />
                    </div>
                  </div>

                  <div className="technical-visual-bottom">
                    <span>DESIGN / COORDINATION / DETAIL</span>
                    <span>IED — {activeService.number}</span>
                  </div>
                </div>

                {/* SERVICE INFORMATION */}

                <div className="service-showcase-description">
                  <span className="service-detail-category">
                    {activeService.category}
                  </span>

                  <h3>{activeService.title}</h3>

                  <p>{activeService.intro}</p>

                  <div className="service-detail-capabilities">
                    <span className="capabilities-label">
                      KEY CAPABILITIES
                    </span>

                    <div className="capabilities-list">
                      {activeService.capabilities
                        .slice(0, 4)
                        .map((capability, index) => (
                          <div
                            className="capability-line"
                            key={capability}
                          >
                            <span>0{index + 1}</span>
                            <span>{capability}</span>
                          </div>
                        ))}
                    </div>
                  </div>

                  <Link
                    href={`/services/${activeService.slug}`}
                    className="service-explore-link"
                  >
                    Explore this service
                    <span>↗</span>
                  </Link>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* BOTTOM CTA */}

        <motion.div
          className="service-showcase-bottom"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>
            INTEGRATED DESIGN. THOUGHTFUL EXECUTION.
          </span>

          <Link href="/contact">
            Discuss your project
            <span>↗</span>
          </Link>
        </motion.div>

      </div>
    </section>
  );
}