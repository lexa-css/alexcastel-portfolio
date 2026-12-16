
import "./Footer.css";

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="sc-footer">
      <div className="section-inner">
        <div className="sc-footer-inner">
          <div className="sc-footer-brand">
            <a href="#home" className="sc-footer-name">
              alex castel.
            </a>

            <p className="sc-footer-role">
              Designed with intention. Built with logic.
            </p>
          </div>

          <svg
            className="sc-footer-symbol"
            viewBox="0 0 80 80"
            fill="none"
            aria-hidden="true"
            focusable="false"
          >
            {Array.from({ length: 24 }, (_, index) => (
              <line
                key={index}
                x1="40"
                y1="25"
                x2="40"
                y2="3"
                transform={`rotate(${index * 15} 40 40)`}
                stroke="currentColor"
                strokeWidth="1"
              />
            ))}

            <circle
              cx="40"
              cy="40"
              r="10"
              stroke="currentColor"
              strokeWidth="1"
            />
          </svg>
        </div>

        <div className="sc-footer-meta">
          <p>© {year} Alex Castel</p>

          <a href="#home" className="sc-footer-top">
            Back to top
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
