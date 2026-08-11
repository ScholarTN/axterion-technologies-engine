import Reveal from "../components/Reveal.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import { visionMission } from "../data/site.js";

export default function VisionMission() {
  return (
    <section className="section section--dark" id="vision">
      <div className="container">
        <Reveal>
          <SectionTitle
            eyebrow="Vision & Mission"
            title="Where We're Going, and How We Get There."
          />
        </Reveal>
        <div className="vm-grid">
          <Reveal className="vm-card reveal">
            <span className="vm-card__num">01</span>
            <h3>Vision</h3>
            <p>{visionMission.vision}</p>
          </Reveal>
          <Reveal className="vm-card reveal" delay={120}>
            <span className="vm-card__num">02</span>
            <h3>Mission</h3>
            <p>{visionMission.mission}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
