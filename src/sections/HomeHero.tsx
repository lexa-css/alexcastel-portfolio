
import "./HomeHero.css";

export const HomeHero = () => {
  return (
    <section id="home" className="sc-hero">
      <div className="section-inner sc-hero-inner">

        <p className="section-kicker sc-hero-kicker">
          Independent Frontend Developer
        </p>

        <h1 className="sc-hero-title">
          <span>Design-minded.</span>
          <span>Technically driven.</span>
        </h1>

        <div className="sc-hero-content">
          <div className="sc-hero-text">
            <p className="sc-hero-body">
              I'm Alex Castel, a frontend developer specializing in React and TypeScript, combining technical precision with a designer's approach to digital experiences.
            </p>

            <div className="sc-hero-actions">
              <a href="#projects" className="hero-link-primary">
                Explore my work
                <span aria-hidden="true">↓</span>
              </a>

              <a href="#contact" className="hero-link-secondary">
                Get in touch
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="sc-hero-signature" aria-hidden="true">
            <svg viewBox="0 0 120 120" fill="none">
              {Array.from({ length: 12 }, (_, index) => (
                <line
                  key={index}
                  x1="60"
                  y1="8"
                  x2="60"
                  y2="112"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  transform={`rotate(${index * 15} 60 60)`}
                />
              ))}

              <circle
                cx="60"
                cy="60"
                r="16"
                fill="var(--bg)"
                stroke="currentColor"
              />

              <circle
                cx="60"
                cy="60"
                r="3"
                fill="currentColor"
              />
            </svg>
          </div>
        </div>

        <div className="sc-hero-meta">
          <span>San Diego / Tijuana</span>

          <span className="sc-hero-availability">
            <span
              className="availability-dot"
              aria-hidden="true"
            />
            Available for projects
          </span>
        </div>

      </div>
    </section>
  );
};
