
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

      <main id="main-content">
        <HomeHero />
        <PortfolioSection />
        <AboutSection />
        <SkillsSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}

export default App;
