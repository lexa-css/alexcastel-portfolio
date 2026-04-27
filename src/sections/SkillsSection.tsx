import React from "react";
import "./SkillsSection.css";

const frontend = [
  "React",
  "Vite",
  "JavaScript (ES6+)",
  "TypeScript (learning)",
  "Reusable Components",
  "React Hooks",
  "Responsive Design",
  "Flexbox & Grid",
  "Modern CSS",
  "Accessibility Basics",
];

const dataApis = [
  "REST APIs",
  "Fetch / Axios",
  "Firebase",
  "Firestore CRUD",
  "SQL",
  "MySQL",
  "PHP CRUD",
];

const workflow = [
  "Git",
  "GitHub",
  "VS Code",
  "Chrome DevTools",
  "Figma",
  "npm",
  "Vercel",
];

const growing = [
  "Python",
  "FastAPI",
  "Flask",
  "Backend Patterns",
  "Full-Stack Architecture",
];

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="sc-skills">
      <div className="sc-skills-inner">
        <header className="sc-skills-header">
          <p className="sc-skills-kicker">Skills</p>

          <h2 className="sc-skills-title">
            Tools, systems, and frontend thinking
          </h2>

          <p className="sc-skills-intro">
            I build modern interfaces with a focus on clean architecture,
            reusable components, responsive layouts, and smooth user
            experiences.
          </p>
        </header>

        <div className="sc-skills-grid">
          <div className="sc-skills-card">
            <h3>Frontend</h3>
            <div className="sc-tag-list">
              {frontend.map((skill) => (
                <span key={skill} className="sc-skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="sc-skills-card">
            <h3>Data & APIs</h3>
            <div className="sc-tag-list">
              {dataApis.map((skill) => (
                <span key={skill} className="sc-skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="sc-skills-card">
            <h3>Workflow</h3>
            <div className="sc-tag-list">
              {workflow.map((skill) => (
                <span key={skill} className="sc-skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="sc-skills-card">
            <h3>Currently Growing</h3>
            <div className="sc-tag-list">
              {growing.map((skill) => (
                <span
                  key={skill}
                  className="sc-skill-tag sc-skill-tag--soft"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};