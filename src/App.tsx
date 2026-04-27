import { Header } from "./components/layout/Header";
import { HomeHero } from "./sections/HomeHero";
import { PortfolioSection } from "./sections/PortfolioSection";
import { AboutSection } from "./sections/AboutSection";
import { SkillsSection } from "./sections/SkillsSection";
import { ContactSection } from "./sections/ContactSection";
import { Footer } from "./components/layout/Footer";

function App() {
  return (
    <>
      <Header />

      <main>
        <HomeHero />

        <section id="projects">
          <PortfolioSection />
        </section>

        <section id="about">
          <AboutSection />
        </section>

        <section id="skills">
          <SkillsSection />
        </section>

        <section id="contact">
          <ContactSection />
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;