import React from "react";
import "./StudioSection.css";

export const StudioSection: React.FC = () => {
  return (
    <section id="services" className="sc-studio">
      <div className="sc-studio-inner">
        <div className="sc-studio-story">
          <p className="sc-studio-kicker">Services</p>

          <h2 className="sc-studio-title">
            Clean websites. Thoughtful frontend execution.
          </h2>

          <p className="sc-studio-lead">
            I help brands, small businesses, and creative professionals build
            modern websites that look sharp, load fast, and feel easy to use.
          </p>

          <p className="sc-studio-body">
            My background in design allows me to approach development with a
            strong eye for layout, hierarchy, spacing, and brand presence —
            while building with modern frontend tools like React, Vite, and
            scalable component systems.
          </p>

          <p className="sc-studio-body">
            Whether it’s a portfolio site, landing page, business website, or
            custom frontend build, the goal is the same: create something clean,
            useful, and memorable.
          </p>
        </div>

        <div className="sc-studio-process">
          <p className="sc-process-label">Process</p>

          <ul className="sc-process-list">
            <li className="sc-process-item">
              <span className="sc-process-step">01 · Discover</span>
              <p>Goals, audience, structure, and content needs.</p>
            </li>

            <li className="sc-process-item">
              <span className="sc-process-step">02 · Design</span>
              <p>Layout direction, hierarchy, responsive UI planning.</p>
            </li>

            <li className="sc-process-item">
              <span className="sc-process-step">03 · Build</span>
              <p>React frontend development with clean reusable components.</p>
            </li>

            <li className="sc-process-item">
              <span className="sc-process-step">04 · Optimize</span>
              <p>Performance, accessibility, polish, and SEO basics.</p>
            </li>

            <li className="sc-process-item">
              <span className="sc-process-step">05 · Launch</span>
              <p>Deploy live and prepare for growth.</p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};