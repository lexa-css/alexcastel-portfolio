import React from "react";
import "./PortfolioSection.css";
import { projects } from "../data/projects";

export const PortfolioSection: React.FC = () => {
  return (
    <section id="projects" className="sc-portfolio">
      <div className="sc-portfolio-inner">
        <header className="sc-portfolio-header">
          <p className="sc-portfolio-kicker">Selected Work</p>

          <h2 className="sc-portfolio-title">
            Frontend Projects & Web Builds
          </h2>

          <p className="sc-portfolio-intro">
            A selection of React applications, business websites, and digital
            experiences focused on clean UI, responsive design, performance,
            and real-world usability.
          </p>
        </header>

        <div className="sc-portfolio-grid">
          {projects.map((project) => (
            <article key={project.id} className="sc-project-card">
              <div className="sc-project-header">
                <h3 className="sc-project-title">{project.title}</h3>
                <span className="sc-project-year">{project.year}</span>
              </div>

              <p className="sc-project-role">{project.role}</p>

              <p className="sc-project-desc">
                {project.description}
              </p>

              <div className="sc-project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="sc-tag">
                    {tag}
                  </span>
                ))}
              </div>

              {project.link && (
                <a
                  href={project.link}
                  className="sc-project-link"
                  target="_blank"
                  rel="noreferrer"
                >
                  View project →
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};