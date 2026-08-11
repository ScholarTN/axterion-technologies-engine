import Logo from "../components/Logo.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import { company, founderMessage } from "../data/site.js";

export default function FounderMessage() {
  return (
    <section className="section section--dark" id="founder">
      <div className="container founder">
        <Reveal>
          <SectionTitle eyebrow="About Us" title="A Message From Our Founder" />
          <div className="founder__portrait" style={{ marginTop: 34 }} aria-hidden="true">
            <div style={{ color: "#fff", transform: "scale(2.6)", padding: "40px 0" }}>
              <Logo showWord={false} />
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <span className="founder__mark" aria-hidden="true">
            &ldquo;
          </span>
          <blockquote>{founderMessage}</blockquote>
          <div className="founder__name">
            <strong>{company.founder.name}</strong>
            <span>{company.founder.title}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
