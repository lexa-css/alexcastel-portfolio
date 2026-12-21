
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
  const projectNumber = String(index + 1).padStart(2, "0");

  const cardContent = (
    <>
      {/* 01. Editorial metadata */}

      <div className="sc-project-meta">
        <span className="sc-project-meta-category">
          {projectNumber} / {project.category}
        </span>

        <span className={`sc-project-status sc-status-${project.status}`}>
          {statusLabels[project.status]}
        </span>
      </div>

      {/* 02. Project visual */}

      <div className="sc-project-visual">
        {project.image ? (
          <img
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="sc-project-placeholder">
            <span className="sc-project-index">
              {projectNumber}
            </span>

            <span className="sc-project-placeholder-title">
              {project.title}
            </span>

            <span className="sc-project-placeholder-category">
              {project.category}
            </span>
          </div>
        )}
      </div>

      {/* 03. Project information */}

      <div className="sc-project-content">
        <div className="sc-project-header">
          <h3 className="sc-project-title">
            {project.title}
          </h3>

          <div className="sc-project-header-meta">
            <span className="sc-project-year">
              {project.year}
            </span>

            {project.link && (
              <span
                className="sc-project-arrow"
                aria-hidden="true"
              >
                ↗
              </span>
            )}
          </div>
        </div>

        <p className="sc-project-role">
          {project.role}
        </p>

        <p className="sc-project-desc">
          {project.description}
        </p>

        {/* 04. Technology metadata */}

        {project.tags.length > 0 && (
          <ul
            className="sc-project-tags"
            aria-label="Technologies used"
          >
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}

        {/* 05. Project link */}

        {project.link && (
          <span className="sc-project-link">
            View project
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
