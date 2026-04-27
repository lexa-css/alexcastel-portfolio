import React from "react";
import "./AboutSection.css";

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="sc-about">
      <div className="sc-about-inner">
        <div className="sc-about-text">
          <p className="sc-about-kicker">About</p>

          <h2 className="sc-about-title">Designer’s eye. Developer’s mindset.</h2>

          <p className="sc-about-body">
            I’m a frontend developer focused on building clean, scalable React
            applications with strong UI structure, accessibility, and performance.
            I enjoy turning complex ideas into intuitive interfaces and reusable
            component systems.
          </p>

          <p className="sc-about-body">
            My background in fashion design sharpened the way I solve problems:
            balancing creativity with precision, structure, and execution.
            Designing garments taught me how to think in systems, hierarchy,
            proportions, and real-world usability — skills that translate
            naturally into frontend development.
          </p>

          <p className="sc-about-body">
            I’ve completed formal coursework in JavaScript, React, SQL,
            PHP/MySQL, and Angular, and I’m currently expanding into Python
            and backend technologies to grow as a full-stack developer.
          </p>
        </div>
      </div>
    </section>
  );
};