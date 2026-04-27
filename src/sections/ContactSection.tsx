import React from "react";
import "./ContactSection.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { socialLinks } from "../data/socialLinks";

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="sc-contact">
      <div className="sc-contact-inner">
        <header className="sc-contact-header">
          <p className="sc-contact-kicker">Contact</p>

          <h2 className="sc-contact-title">
            Let’s build something clean and effective
          </h2>

          <p className="sc-contact-intro">
            I’m open to frontend opportunities, freelance projects, and
            collaborations where thoughtful design and solid execution matter.
          </p>
        </header>

        <div className="sc-contact-grid">
          <div className="sc-contact-card">
            <h3>Reach Me</h3>

            <div className="sc-contact-links">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="sc-contact-link"
                >
                  <FontAwesomeIcon icon={item.icon} className="icon" />
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="sc-contact-card">
            <h3>How I Can Help</h3>

            <ul className="sc-contact-list">
              <li>React websites & landing pages</li>
              <li>Responsive UI implementation</li>
              <li>Portfolio & business websites</li>
              <li>Frontend redesigns</li>
              <li>SEO-friendly static sites</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};