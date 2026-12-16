
import "./AboutSection.css";

const principles = [
  {
    id: "01",
    title: "Curiosity",
    description: "Question how things work.",
  },
  {
    id: "02",
    title: "Structure",
    description: "Find the logic within complexity.",
  },
  {
    id: "03",
    title: "Imagination",
    description: "Explore what doesn't exist yet.",
  },
  {
    id: "04",
    title: "Precision",
    description: "Make every element intentional.",
  },
] as const;

export const AboutSection = () => {
  return (
    <section
      id="about"
      className="sc-about"
      data-theme="light"
      aria-labelledby="about-title"
    >
      <div className="section-inner">
        <header className="sc-about-header">
          <p className="section-kicker">
            02 / Behind the code
          </p>

          <h2 id="about-title" className="section-title">
            Between logic
            <br />
            and imagination.
          </h2>
        </header>

        <div className="sc-about-grid">
          <div className="sc-about-text">
            <p className="sc-about-intro">
              I’m a frontend developer, a creative thinker,
              and an endlessly curious individual.
            </p>

            <p>
              I love understanding how things work, discovering
              patterns, connecting ideas, and transforming
              complexity into something meaningful.
            </p>

            <p>
              My background in fashion design in Paris taught
              me to see creativity not as the opposite of logic,
              but as something that thrives through structure.
              From constructing garments to building digital
              interfaces, I’ve always been fascinated by the
              relationship between individual elements and
              the systems they create.
            </p>

            <p>
              As a developer, I bring this perspective into
              building responsive, accessible, and maintainable
              web applications. I work primarily with React
              and TypeScript, with a particular interest in
              component architecture, design systems, and
              intuitive user experiences.
            </p>

            <p>
              I’m also expanding my knowledge of Python and
              backend technologies as I grow toward full-stack
              development. What excites me most about technology
              is its endless room for exploration.
            </p>
          </div>

          <div className="sc-about-principles">
            <h3 className="sc-about-label">
              My operating principles
            </h3>

            <ol className="sc-about-principle-list">
              {principles.map((principle) => (
                <li
                  key={principle.id}
                  className="sc-about-principle"
                >
                  <span
                    className="sc-about-index"
                    aria-hidden="true"
                  >
                    {principle.id}
                  </span>

                  <div className="sc-about-principle-content">
                    <h4>{principle.title}</h4>
                    <p>{principle.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="sc-about-signature">
          <p className="sc-about-statement">
            I enjoy understanding systems as much as
            I enjoy imagining what they could become.
          </p>

          <p className="sc-about-label">
            Curiosity × Logic × Imagination
          </p>
        </div>
      </div>
    </section>
  );
};
