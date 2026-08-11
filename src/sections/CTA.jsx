import Button from "../components/Button.jsx";
import Reveal from "../components/Reveal.jsx";

export default function CTA() {
  return (
    <section className="section cta-band" aria-label="Start a project">
      <div className="cta-band__orb cta-band__orb--a" aria-hidden="true" />
      <div className="cta-band__orb cta-band__orb--b" aria-hidden="true" />
      <div className="container">
        <Reveal className="cta-band__inner reveal">
          <h2>Let&rsquo;s Build Something Lasting.</h2>
          <p>
            Have a business challenge, product idea, or process that could be transformed with
            technology?
          </p>
          <div className="cta-band__actions">
            <Button href="#contact" variant="primary" withArrow>
              Start a Conversation
            </Button>
            <Button href="#services" variant="ghost-light">
              View Our Services
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
