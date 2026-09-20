import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./sections/Hero.jsx";
import Pillars from "./sections/Pillars.jsx";
import About from "./sections/About.jsx";
import VisionMission from "./sections/VisionMission.jsx";
import Services from "./sections/Services.jsx";
import Projects from "./sections/Projects.jsx";
import AISection from "./sections/AISection.jsx";
import WhyAxterion from "./sections/WhyAxterion.jsx";
import Process from "./sections/Process.jsx";
import Industries from "./sections/Industries.jsx";
import FounderMessage from "./sections/FounderMessage.jsx";
import Roadmap from "./sections/Roadmap.jsx";
import Values from "./sections/Values.jsx";
import Testimonials from "./sections/Testimonials.jsx";
import CTA from "./sections/CTA.jsx";
import Contact from "./sections/Contact.jsx";
import { company } from "./data/site.js";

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
        <Projects />
        <AISection />
        <WhyAxterion />
        <Process />
        <Industries />
        <FounderMessage />
        <Roadmap />
        <Values />
        <Testimonials />
        <CTA />
        <Contact />
      </main>
      <Footer />
      <a
        className="whatsapp-float"
        href={`https://wa.me/${company.whatsapp[0].number}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Axterion on WhatsApp"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M20.5 11.8a8.5 8.5 0 0 1-12.62 7.44L3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 20.5 11.8Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9.1 7.8c.2-.4.4-.4.7-.4h.4c.2 0 .4.1.5.4l.6 1.4c.1.2.1.4 0 .6l-.5.7c.5 1 1.2 1.7 2.2 2.2l.7-.5c.2-.1.4-.1.6 0l1.4.6c.3.1.4.3.4.5v.4c0 .3 0 .5-.4.7-.5.2-1.1.3-1.7.1-2.5-.7-4.5-2.7-5.2-5.2-.2-.6-.1-1.2.1-1.7Z" fill="currentColor" />
        </svg>
      </a>
    </>
  );
}
