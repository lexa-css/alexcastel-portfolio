
import { useEffect, useState } from "react";
import { navLinks } from "../../data/navLinks";
import "./Header.css";

export const Header = () => {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  // Active section tracking
  useEffect(() => {
    const sectionIds = [
      "home",
      ...navLinks.map((link) => link.id),
    ];

    const updateActiveSection = () => {
      const scrollPosition =
        window.scrollY + window.innerHeight * 0.3;

      let currentSection = "home";

      for (const id of sectionIds) {
        const section = document.getElementById(id);

        if (!section) continue;

        const sectionTop =
          section.getBoundingClientRect().top +
          window.scrollY;

        if (sectionTop <= scrollPosition) {
          currentSection = id;
        }
      }

      // Handle the last section near the page bottom
      const isAtBottom =
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 4;

      if (isAtBottom && document.getElementById("contact")) {
        currentSection = "contact";
      }

      setActive(currentSection);
    };

    let frameId: number | null = null;

    const handleScroll = () => {
      if (frameId !== null) return;

      frameId = window.requestAnimationFrame(() => {
        updateActiveSection();
        frameId = null;
      });
    };

    updateActiveSection();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  // Close mobile menu with Escape
  useEffect(() => {
    if (!menuOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        document.getElementById("menu-toggle")?.focus();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  return (
    <header className="main-header">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <div className="header-inner">
        <a
          href="#home"
          className="header-logo"
          aria-label="Alex Castel home"
          onClick={() => setMenuOpen(false)}
        >
          <span className="header-name">
            alex castel.
          </span>

          <span className="header-role">
            Design & Development
          </span>
        </a>

        <button
          id="menu-toggle"
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((previous) => !previous)}
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>

          <span
            className={`menu-icon ${
              menuOpen ? "menu-icon--open" : ""
            }`}
            aria-hidden="true"
          >
            <span />
            <span />
          </span>
        </button>

        <nav
          id="main-navigation"
          className={`header-nav ${
            menuOpen ? "header-nav--open" : ""
          }`}
          aria-label="Main navigation"
        >
          {navLinks.map((link, index) => (
            <a
              key={link.id}
              href={link.href}
              className={`nav-link ${
                active === link.id
                  ? "nav-link--active"
                  : ""
              }`}
              aria-current={
                active === link.id ? "location" : undefined
              }
              onClick={() => setMenuOpen(false)}
            >
              <span className="nav-index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>

              {link.label}

              {link.id === "contact" && (
                <span aria-hidden="true">↗</span>
              )}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};
