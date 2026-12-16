
import {
  skillCategories,
  currentExplorations,
} from "../data/skills";

import "./SkillsSection.css";

export const SkillsSection = () => {
  return (
    <section
      id="skills"
      className="sc-skills"
      data-theme="light"
      aria-labelledby="skills-title"
    >
      <div className="section-inner">
        <header className="sc-skills-header">
          <p className="section-kicker">
            03 / Technical expertise
          </p>

          <h2 id="skills-title" className="section-title">
            The architecture
            <br />
            behind the experience.
          </h2>

          <p className="section-copy">
            A technical toolkit shaped by curiosity,
            systematic thinking, and the pursuit of
            better digital experiences.
          </p>
        </header>

        <div className="sc-skills-categories">
          {skillCategories.map((category, index) => (
            <div
              key={category.id}
              className="sc-skills-category"
            >
              <span
                className="sc-skills-index"
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="sc-skills-category-heading">
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </div>

              <ul className="sc-skills-list">
                {category.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="sc-skills-exploration">
          <div>
            <p className="sc-skills-label">
              05 / Current explorations
            </p>

            <h3>Beyond the frontend.</h3>

            <p className="sc-skills-exploration-copy">
              Expanding my understanding of the systems
              behind the interface, one layer at a time.
            </p>
          </div>

          <ul className="sc-skills-list">
            {currentExplorations.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>

        <p className="sc-skills-signature">
          Build / Understand / Refine / Repeat
        </p>
      </div>
    </section>
  );
};
