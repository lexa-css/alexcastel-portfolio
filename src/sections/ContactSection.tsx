
import { contactEmail, socialLinks } from "../data/socialLinks";
import "./ContactSection.css";

export const ContactSection = () => {
  const externalLinks = socialLinks.filter(
    (link) => link.external
  );

  return (
    <section
      id="contact"
      className="sc-contact"
      aria-labelledby="contact-title"
    >
      <div className="section-inner">
        <header className="sc-contact-header">
          <p className="section-kicker">
            04 / Start a conversation
          </p>

          <h2 id="contact-title" className="section-title">
            Let’s build
            <br />
            something meaningful.
          </h2>

          <p className="section-copy">
            I’m open to frontend development opportunities,
            creative collaborations, and projects where
            thoughtful design meets technical precision.
          </p>
        </header>

        <div className="sc-contact-primary">
          <p className="sc-contact-label">
            Good ideas begin with a conversation.
          </p>

          <a
            href={`mailto:${contactEmail}`}
            className="sc-contact-email"
          >
            <span>{contactEmail}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <nav
          className="sc-contact-socials"
          aria-label="Professional profiles"
        >
          {externalLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="sc-contact-social"
            >
              {link.label}
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
};
