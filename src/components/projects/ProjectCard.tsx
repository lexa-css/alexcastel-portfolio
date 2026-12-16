
import type { Project } from "../../data/projects";
import "./ProjectCard.css";

interface ProjectCardProps {
  project: Project;
  index: number;
}

const statusLabels = {
  live: "Live project",
  "in-development": "In development",
  archived: "Archived",
} satisfies Record<Project["status"], string>;

export const ProjectCard = ({
  project,
  index,
}: ProjectCardProps) => {
  const cardContent = (
    <>
      <div className="sc-project-visual">
        {project.image ? (
          <img
            src={project.image}
            alt={project.imageAlt ?? `${project.title} preview`}
            loading="lazy"
          />
        ) : (
          <div className="sc-project-placeholder">
            <span className="sc-project-index">
              0{index + 1}
            </span>
            <span className="sc-project-placeholder-title">
              {project.title}
            </span>
            <span className="sc-project-placeholder-category">
              {project.category}
            </span>
          </div>
        )}

        <span className={`sc-project-status sc-status-${project.status}`}>
          {statusLabels[project.status]}
        </span>

        {project.link && (
          <span className="sc-project-arrow" aria-hidden="true">
            ↗
          </span>
        )}
      </div>

      <div className="sc-project-content">
        <div className="sc-project-header">
          <div>
            <p className="sc-project-category">
              {project.category}
            </p>

            <h3 className="sc-project-title">
              {project.title}
            </h3>
          </div>

          <span className="sc-project-year">
            {project.year}
          </span>
        </div>

        <p className="sc-project-role">
          {project.role}
        </p>

        <p className="sc-project-desc">
          {project.description}
        </p>

        {project.tags.length > 0 && (
          <ul className="sc-project-tags" aria-label="Technologies used">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}

        {project.link && (
          <span className="sc-project-link">
            View project <span aria-hidden="true">↗</span>
          </span>
        )}
      </div>
    </>
  );

  return project.link ? (
    <a
      href={project.link}
      className="sc-project-card"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`View ${project.title} website (opens in a new tab)`}
    >
      {cardContent}
    </a>
  ) : (
    <article className="sc-project-card">
      {cardContent}
    </article>
  );
};
