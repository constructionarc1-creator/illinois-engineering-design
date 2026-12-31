
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Blog", href: "/blog" },
];

const services = [
  {
    number: "01",
    name: "Architectural Design",
    description: "Thoughtful spaces and architectural planning.",
    href: "/services/architectural-design",
  },
  {
    number: "02",
    name: "Structural Engineering",
    description: "Integrated structural design solutions.",
    href: "/services/structural-engineering",
  },
  {
    number: "03",
    name: "CAD Drafting",
    description: "Precise drawings and technical detailing.",
    href: "/services/cad-drafting",
  },
  {
    number: "04",
    name: "BIM Modeling",
    description: "Coordinated digital building models.",
    href: "/services/bim-modeling",
  },
  {
    number: "05",
    name: "Technical Documentation",
    description: "Clear and organized project documentation.",
    href: "/services/technical-documentation",
  },
  {
    number: "06",
    name: "Design Coordination",
    description: "Connected design disciplines and workflows.",
    href: "/services/design-coordination",
  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const headerRef = useRef(null);

  const closeMenus = () => {
    setMenuOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target)
      ) {
        setServicesOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeMenus();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header className="site-header" ref={headerRef}>
      <div className="nav-container">

        <Link href="/" className="nav-logo" onClick={closeMenus}>
          <span className="logo-mark">IE</span>
          <span className="logo-text">
            <strong>ILLINOIS</strong>
            <small>ENGINEERING DESIGN</small>
          </span>
        </Link>

        <nav className="desktop-nav">
          {navLinks.slice(0, 2).map((link) => (
            <Link key={link.name} href={link.href}>
              {link.name}
            </Link>
          ))}

          <div
            className={`nav-services-wrap ${
              servicesOpen ? "is-open" : ""
            }`}
          >
            <button
              type="button"
              className="nav-services-trigger"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
            >
              Services
              <span className="nav-chevron">⌄</span>
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  className="services-mega-menu"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.22 }}
                >
                  <div className="mega-menu-intro">
                    <span className="mega-eyebrow">
                      WHAT WE DO
                    </span>

                    <h3>
                      Our
                      <br />
                      Expertise<span>.</span>
                    </h3>

                    <p>
                      Integrated design and engineering services,
                      developed with precision and purpose.
                    </p>

                    <Link
                      href="/services"
                      className="mega-view-all"
                      onClick={closeMenus}
                    >
                      Explore All Services <span>↗</span>
                    </Link>

                    <div className="mega-intro-decoration">
                      <span>IE</span>
                      <span>DESIGN · ENGINEERING · DETAIL</span>
                    </div>
                  </div>

                  <div className="mega-menu-services">
                    <div className="mega-services-heading">
                      <span>OUR SERVICES</span>
                      <span>01 — 06</span>
                    </div>

                    <div className="mega-services-grid">
                      <div className="mega-services-column">
                        {services.slice(0, 3).map((service) => (
                          <Link
                            href={service.href}
                            className="mega-service-item"
                            key={service.number}
                            onClick={closeMenus}
                          >
                            <span className="mega-service-number">
                              {service.number}
                            </span>

                            <span className="mega-service-info">
                              <strong>{service.name}</strong>
                              <small>{service.description}</small>
                            </span>

                            <span className="mega-service-arrow">
                              ↗
                            </span>
                          </Link>
                        ))}
                      </div>

                      <div className="mega-services-column">
                        {services.slice(3, 6).map((service) => (
                          <Link
                            href={service.href}
                            className="mega-service-item"
                            key={service.number}
                            onClick={closeMenus}
                          >
                            <span className="mega-service-number">
                              {service.number}
                            </span>

                            <span className="mega-service-info">
                              <strong>{service.name}</strong>
                              <small>{service.description}</small>
                            </span>

                            <span className="mega-service-arrow">
                              ↗
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {navLinks.slice(2).map((link) => (
            <Link key={link.name} href={link.href}>
              {link.name}
            </Link>
          ))}
        </nav>

        <Link href="/contact" className="nav-cta">
          Get a Quote <span>↗</span>
        </Link>

        <button
          type="button"
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          onClick={() => {
            setMenuOpen((prev) => !prev);
            setMobileServicesOpen(false);
          }}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.slice(0, 2).map((link, index) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.06 }}
              >
                <Link href={link.href} onClick={closeMenus}>
                  {link.name}
                  <span>↗</span>
                </Link>
              </motion.div>
            ))}

            <div className="mobile-services">
              <button
                type="button"
                className="mobile-services-trigger"
                onClick={() =>
                  setMobileServicesOpen((prev) => !prev)
                }
                aria-expanded={mobileServicesOpen}
              >
                Services
                <span className={mobileServicesOpen ? "rotated" : ""}>
                  ⌄
                </span>
              </button>

              <AnimatePresence>
                {mobileServicesOpen && (
                  <motion.div
                    className="mobile-services-list"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <Link href="/services" onClick={closeMenus}>
                      All Services <span>↗</span>
                    </Link>

                    {services.map((service) => (
                      <Link
                        href={service.href}
                        key={service.number}
                        onClick={closeMenus}
                      >
                        <small>{service.number}</small>
                        {service.name}
                        <span>↗</span>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navLinks.slice(2).map((link, index) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: (index + 3) * 0.06 }}
              >
                <Link href={link.href} onClick={closeMenus}>
                  {link.name}
                  <span>↗</span>
                </Link>
              </motion.div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
