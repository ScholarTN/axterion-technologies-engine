import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./sections/Hero.jsx";
import Pillars from "./sections/Pillars.jsx";
import About from "./sections/About.jsx";
import VisionMission from "./sections/VisionMission.jsx";
import Services from "./sections/Services.jsx";
import AISection from "./sections/AISection.jsx";
import WhyAxterion from "./sections/WhyAxterion.jsx";
import Process from "./sections/Process.jsx";
import Industries from "./sections/Industries.jsx";
import FounderMessage from "./sections/FounderMessage.jsx";
import Roadmap from "./sections/Roadmap.jsx";
import Values from "./sections/Values.jsx";
import CTA from "./sections/CTA.jsx";
import Contact from "./sections/Contact.jsx";

/** The full Axterion single-page site. Reorder sections here. */
export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Pillars />
        <About />
        <VisionMission />
        <Services />
        <AISection />
        <WhyAxterion />
        <Process />
        <Industries />
        <FounderMessage />
        <Roadmap />
        <Values />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
