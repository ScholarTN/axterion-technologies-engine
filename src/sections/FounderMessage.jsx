import Reveal from "../components/Reveal.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import { cofounderMessage, company, founderMessage } from "../data/site.js";

export default function FounderMessage() {
  return (
    <section className="section section--dark" id="founder">
      <div className="container">
        <Reveal>
          <SectionTitle eyebrow="About Us" title="A Message From Our Founders" />
        </Reveal>
        <div className="leadership-grid">
          <Reveal delay={80}>
            <article className="leadership-card">
              <div className="leadership-card__placeholder" aria-hidden="true">
                <span>AX</span>
              </div>
              <div className="leadership-card__content">
                <span className="founder__mark" aria-hidden="true">&ldquo;</span>
                <blockquote>{founderMessage}</blockquote>
                <div className="founder__name">
                  <strong>{company.founder.name}</strong>
                  <span>{company.founder.title}</span>
                </div>
              </div>
            </article>
          </Reveal>
          <Reveal delay={160}>
            <article className="leadership-card leadership-card--reverse">
              <img
                className="leadership-card__portrait"
                src="/takudzwa-muzovaka.png"
                alt="Takudzwa Muzovaka, Co-Founder of Axterion"
              />
              <div className="leadership-card__content">
                <span className="founder__mark" aria-hidden="true">&ldquo;</span>
                <blockquote>{cofounderMessage}</blockquote>
                <div className="founder__name">
                  <strong>{company.cofounder.name}</strong>
                  <span>{company.cofounder.title}</span>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
