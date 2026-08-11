import Button from "../components/Button.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import NetworkVisual from "../components/NetworkVisual.jsx";

export default function About() {
  return (
    <section className="section section--alt" id="about">
      <div className="container split">
        <Reveal className="split__text reveal">
          <SectionTitle eyebrow="About Axterion" title="Technology Built to Last." />
          <div style={{ marginTop: 26 }}>
            <p>
              Axterion is a technology company built on a simple belief: intelligent systems,
              built with precision and designed to last, are the foundation on which businesses
              grow.
            </p>
            <p>
              We work where careful engineering, solid foundations and transformative technology
              converge — the point at which a business stops fighting its tools and starts
              compounding on them.
            </p>
            <p>
              Axterion began as a technology consultancy, helping businesses adopt AI, build
              modern web and mobile products, and automate the work that slows them down.
            </p>
            <p>
              But Axterion is not intended to remain an agency. It is being built as a long-term
              technology company — one that grows into software products, cloud infrastructure,
              applied research, media and investment in the technologies that come next.
            </p>
          </div>
          <div className="split__actions">
            <Button href="#roadmap" variant="outline" withArrow>
              Discover Axterion
            </Button>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div
            style={{
              background: "var(--navy)",
              borderRadius: "var(--radius-lg)",
              padding: "20px",
              boxShadow: "var(--shadow-md)",
            }}
          >
            <NetworkVisual
              centerLabel="AXTERION"
              nodes={["Strategy", "Engineering", "AI Systems", "Infrastructure", "Support"]}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
