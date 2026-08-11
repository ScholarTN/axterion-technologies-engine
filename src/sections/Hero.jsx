import Button from "../components/Button.jsx";
import NetworkVisual from "../components/NetworkVisual.jsx";
import Reveal from "../components/Reveal.jsx";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__grid-bg" aria-hidden="true" />
      <div className="container hero__inner">
        <Reveal>
          <span className="hero__kicker">Technology • AI • Software • Automation</span>
          <h1>
            Engineering <span>Intelligent</span> Growth.
          </h1>
          <p className="hero__lead">
            We engineer intelligent, dependable technology that helps businesses work smarter,
            move faster, and grow with confidence.
          </p>
          <div className="hero__actions">
            <Button href="#contact" variant="primary" withArrow>
              Start a Project
            </Button>
            <Button href="#services" variant="ghost-light">
              Explore Our Services
            </Button>
          </div>
          <div className="hero__stats">
            <div className="hero__stat">
              <strong>AI-Native</strong>
              <span>Built into every solution</span>
            </div>
            <div className="hero__stat">
              <strong>Full Stack</strong>
              <span>Strategy to deployment</span>
            </div>
            <div className="hero__stat">
              <strong>Harare → Global</strong>
              <span>African engineering standard</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <NetworkVisual />
        </Reveal>
      </div>
    </section>
  );
}
