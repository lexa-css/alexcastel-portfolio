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
            Frontend Developer Building Elegant, Scalable React Applications
          </h1>

          <p className="sc-hero-body">
            I’m Alex Castel, a frontend developer with a designer’s eye. I build
            clean, responsive React applications focused on strong component
            architecture, accessible UI, performance, and SEO-friendly structure.
          </p>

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
            <span>Currently building</span>
            <strong>React · Vite · SEO-ready sites</strong>
          </div>
        </div>
      </div>
    </section>
  );
};