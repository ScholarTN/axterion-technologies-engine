import Reveal from "../components/Reveal.jsx";
import { pillars } from "../data/site.js";

const icons = {
  Precision: "M12 3v3m0 12v3M3 12h3m12 0h3M12 8.5A3.5 3.5 0 1 0 12 15.5 3.5 3.5 0 0 0 12 8.5Z",
  Foundation: "M12 3l9 5-9 5-9-5 9-5Zm9 9-9 5-9-5m18 4-9 5-9-5",
  Transformation: "M5 15l7-6 7 6M5 20l7-6 7 6",
};

export default function Pillars() {
  return (
    <section className="section" aria-label="Brand pillars" style={{ paddingTop: 0 }}>
      <div className="container">
        <Reveal className="pillars reveal">
          {pillars.map((pillar) => (
            <div className="pillar" key={pillar.title}>
              <svg
                className="pillar__icon"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={icons[pillar.title]} />
              </svg>
              <h3>{pillar.title}</h3>
              <p>{pillar.text}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
