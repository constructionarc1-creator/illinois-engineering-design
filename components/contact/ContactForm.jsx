"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="contact-form-section" id="project-inquiry">
      <div className="contact-form-inner">

        <motion.div
          className="contact-form-intro"
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="contact-section-label">START A CONVERSATION</span>

          <h2>
            Tell Us About
            <br />
            Your <em>Project.</em>
          </h2>

          <p>
            Provide a few details about your requirements. This will help
            us understand the scope of your inquiry.
          </p>

          <div className="contact-form-note">
            <span className="contact-form-note-mark">IE</span>
            <div>
              <strong>Illinois Engineering Design</strong>
              <small>ARCHITECTURAL & ENGINEERING DESIGN</small>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="contact-form-wrapper"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75 }}
        >
          <div className="contact-form-heading">
            <span>PROJECT INQUIRY</span>
            <h3>How can we assist you?</h3>
          </div>

          <form className="project-contact-form" onSubmit={handleSubmit}>

            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-company">Company</label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  placeholder="Company name (optional)"
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-service">Service Required</label>
                <select
                  id="contact-service"
                  name="service"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  <option>Architectural Design</option>
                  <option>Structural Engineering</option>
                  <option>CAD Drafting</option>
                  <option>BIM Modeling</option>
                  <option>Technical Documentation</option>
                  <option>Design Coordination</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Project Details</label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="Tell us a little about your project and requirements..."
                required
              />
            </div>

            <div className="contact-form-submit">
              <p>
                Fields marked above are required to submit your inquiry.
              </p>

              <button type="submit">
                Send Inquiry <span>↗</span>
              </button>
            </div>

            {submitted && (
              <p className="contact-form-status" role="status">
                Your form layout is ready. Email submission still needs
                to be connected before inquiries can be delivered.
              </p>
            )}

          </form>
        </motion.div>

      </div>
    </section>
  );
}