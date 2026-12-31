
import Link from "next/link";

const footerLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Our Services", href: "/services" },
  { name: "Insights", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main container">

        <div className="footer-brand">
          <Link href="/" className="footer-logo">
            <span className="footer-logo-mark">IE</span>
            <span>
              <strong>ILLINOIS</strong>
              <small>ENGINEERING DESIGN</small>
            </span>
          </Link>

          <p>
            Thoughtful design. Technical precision.
            Engineering solutions developed with purpose.
          </p>

          <Link href="/contact" className="footer-contact-link">
            Discuss Your Project <span>↗</span>
          </Link>
        </div>

        <div className="footer-navigation">
          <h3>Explore</h3>
          {footerLinks.map((link) => (
            <Link key={link.name} href={link.href}>
              {link.name}
            </Link>
          ))}
        </div>

        <div className="footer-services">
          <h3>Our Expertise</h3>
          <Link href="/services">Architectural Design</Link>
          <Link href="/services">Structural Engineering</Link>
          <Link href="/services">Civil Engineering</Link>
          <Link href="/services">CAD Drafting</Link>
          <Link href="/services">BIM Modeling</Link>
        </div>

        <div className="footer-note">
          <h3>Let’s Build with Purpose</h3>
          <p>
            Have a project in mind? Connect with our team
            to discuss your design and engineering requirements.
          </p>
          <Link href="/contact" className="footer-button">
            Get in Touch <span>↗</span>
          </Link>
        </div>

      </div>

      <div className="footer-bottom container">
        <p>© {new Date().getFullYear()} Illinois Engineering Design. All rights reserved.</p>
        <span>Designed with precision.</span>
      </div>
    </footer>
  );
}
