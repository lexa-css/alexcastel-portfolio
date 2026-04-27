import "./Footer.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { socialLinks } from "../../data/socialLinks";

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="sc-footer">
      <div className="sc-footer-inner">
        <div className="sc-footer-brand">
          <h3>Alex Castel</h3>
          <p>
            Frontend developer building elegant React applications with clean UI
            and scalable architecture.
          </p>
        </div>

        <nav className="sc-footer-nav" aria-label="Footer navigation">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
            >
              <FontAwesomeIcon icon={link.icon} className="icon" />
              <span>{link.label}</span>
            </a>
          ))}
        </nav>
      </div>

      <div className="sc-footer-meta">
        <p>© {year} Alex Castel. All rights reserved.</p>
      </div>
    </footer>
  );
};