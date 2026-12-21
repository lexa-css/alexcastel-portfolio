
import React from "react";
import { projects } from "../data/projects";
import { ProjectCard } from "../components/projects/ProjectCard";
import "./PortfolioSection.css";

export const PortfolioSection: React.FC = () => {
  const featuredProjects = projects.filter(
    (project) => project.featured
  );

  const archivedProjects = projects.filter(
    (project) => !project.featured
  );

  return (
    <section id="projects" className="sc-portfolio" data-theme="light">
      <div className="sc-portfolio-inner">

        <header className="sc-portfolio-header">
          <p className="sc-portfolio-kicker">
            01 / Selected Work
          </p>

          <h2 className="sc-portfolio-title">
            Work in practice.
          </h2>

          <p className="sc-portfolio-intro">
            A selection of digital experiences built
            through design thinking, frontend engineering,
            and thoughtful execution.
          </p>
        </header>

        <div className="sc-portfolio-grid">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>

        {archivedProjects.length > 0 && (
          <section className="sc-portfolio-archive">
            <div className="sc-archive-heading">
              <p>Earlier Work</p>
              <span>Previous projects & experiments</span>
            </div>

            <div className="sc-archive-list">
              {archivedProjects.map((project) => (
                <article
                  key={project.id}
                  className="sc-archive-item"
                >
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.category}</p>
                  </div>

                  <span>{project.year}</span>
                </article>
              ))}
            </div>
          </section>
        )}

      </div>
    </section>
  );
};
