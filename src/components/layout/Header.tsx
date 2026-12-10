
import { useEffect, useState } from "react";
import "./Header.css";

const navLinks = [
  { href: "#projects", label: "Work", id: "projects" },
  { href: "#about", label: "About", id: "about" },
  { href: "#skills", label: "Expertise", id: "skills" },
  { href: "#contact", label: "Contact", id: "contact" },
] as const;

export const Header = () => {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-35% 0px -35% 0px",
      }
    );

    const sectionIds = [
      "home",
      ...navLinks.map((link) => link.id),
      "services",
    ];

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);

      if (section) {
        observer.observe(section);
      }
    });

    return () => observer.disconnect();
  }, []);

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
