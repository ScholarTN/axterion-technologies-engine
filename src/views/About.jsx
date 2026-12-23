import CallToAction from "../components/CallToAction.jsx";
import DefinitionList from "../components/DefinitionList.jsx";
import ExternalLink from "../components/ExternalLink.jsx";
import Monument from "../components/Monument.jsx";
import PageHeader from "../components/PageHeader.jsx";
import Portrait from "../components/Portrait.jsx";
import Reveal from "../components/Reveal.jsx";
import Section from "../components/Section.jsx";
import { differentiators, leadership, mission, values, vision } from "../data/site.js";

export default function About() {
  return (
    <>
      <PageHeader
        title="Technology built to last"
        lead="Axterion was founded on a simple belief: systems built with precision, and designed to endure, are the foundation on which businesses grow."
        visual={<Monument />}
      />

      <Section title="The company">
        <div className="prose">
          <p>
            Axterion began as a technology consultancy, helping businesses adopt AI, build modern
            web and mobile products, and automate the work that slows them down.
          </p>
          <p>
            That work continues, and it informs a longer plan. We are building a technology company
            that will grow into software products, cloud infrastructure, applied research, media and
            investment in the technologies that come next.
          </p>
        </div>
      </Section>

      <section className="purpose" aria-label="Vision and mission">
        <div className="container">
          <Reveal>
            <h2>Vision</h2>
            <p>{vision}</p>
          </Reveal>
          <Reveal>
            <h2>Mission</h2>
            <p>{mission}</p>
          </Reveal>
        </div>
      </section>

      <Section title="Working with us">
        <DefinitionList items={differentiators} columns={2} />
      </Section>

      <Section tone="tint" title="What we stand for">
        <DefinitionList items={values} />
      </Section>

      <Section id="leadership" wide title="Leadership">
        <div className="leaders">
          {leadership.map((person) => (
            <Reveal
              as="figure"
              key={person.name}
              className={`leader${person.portrait ? " leader--portrait" : ""}`}
            >
              {person.portrait && <Portrait person={person} />}
              <div>
                <blockquote>{person.statement}</blockquote>
                <figcaption>
                  <strong>{person.name}</strong>
                  <span>{person.title}</span>
                  {person.portfolio && (
                    <ExternalLink href={person.portfolio}>View portfolio</ExternalLink>
                  )}
                </figcaption>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CallToAction />
    </>
  );
}
