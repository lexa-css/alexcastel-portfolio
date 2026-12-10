import React from "react";
import { Button } from "../components/ui/Button";
import "./HomeHero.css";

export const HomeHero: React.FC = () => {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="sc-hero">
      <div className="sc-hero-inner">
        <div className="sc-hero-text">
          <p className="sc-hero-kicker">
            React Developer · UI Systems · Performance
          </p>

          <h1 className="sc-hero-title">
  Design-minded Frontend Developer Building High-Performance React Apps
</h1>

         <p className="sc-hero-body">
  I’m Alex Castel, a frontend developer who blends clean React architecture
  with a designer’s eye for layout, usability, and polished digital experiences.
</p>
<div className="sc-hero-badges">
  <span>React</span>
  <span>Responsive UI</span>
  <span>SEO-ready</span>
</div>
          <div className="sc-hero-actions">
            <Button variant="ghost" onClick={() => scrollTo("#projects")}>
              View projects
            </Button>
            <Button variant="ghost" onClick={() => scrollTo("#contact")}>
              Contact me
            </Button>
          </div>
        </div>

        <div className="sc-hero-visual" aria-hidden="true">
          <div className="sc-logo-wrap">
            <div className="sc-logo-circle">
              <div className="sc-logo-inner">
                <span className="sc-hero-monogram">AC</span>
                <span className="sc-hero-orbit sc-hero-orbit-one" />
                <span className="sc-hero-orbit sc-hero-orbit-two" />
              </div>
            </div>
          </div>

          <div className="sc-hero-card">
           <span>Core Focus</span>
<strong>React · UI Systems · Performance</strong>
          </div>
        </div>
      </div>
    </section>
  );
};