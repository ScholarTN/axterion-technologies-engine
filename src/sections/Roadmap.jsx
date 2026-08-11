import Reveal from "../components/Reveal.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import { roadmap } from "../data/roadmap.js";

const track = ["Consulting", "Software", "Infrastructure", "Research", "Ventures", "Media"];

export default function Roadmap() {
  return (
    <section className="section section--dark" id="roadmap">
      <div className="container">
        <Reveal>
          <SectionTitle
            eyebrow="The Road Ahead"
            title="Building Beyond Today."
            subtitle="Axterion is built to grow well beyond consulting and development."
          />
        </Reveal>

        <div className="roadmap">
          {roadmap.map((item, index) => (
            <Reveal className="roadmap-item reveal" key={item.title} delay={index * 80}>
              <span className="roadmap-item__phase">{item.phase}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="roadmap-track reveal">
          {track.map((label, index) => (
            <span key={label} style={{ display: "contents" }}>
              <span>{label}</span>
              {index < track.length - 1 && (
                <span className="roadmap-track__arrow" aria-hidden="true">
                  →
                </span>
              )}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
