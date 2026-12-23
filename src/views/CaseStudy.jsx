import { Link } from "@tanstack/react-router";
import Arrow from "../components/Arrow.jsx";
import CallToAction from "../components/CallToAction.jsx";
import DefinitionList from "../components/DefinitionList.jsx";
import ExternalLink from "../components/ExternalLink.jsx";
import Flow from "../components/Flow.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { Screenshot } from "../components/ProjectImage.jsx";
import Reveal from "../components/Reveal.jsx";
import Section from "../components/Section.jsx";
import { caseStudies } from "../data/projects.js";

export default function CaseStudy({ project }) {
  const { study } = project;
  const next = caseStudies[(caseStudies.indexOf(project) + 1) % caseStudies.length];

  return (
    <>
      <PageHeader
        title={study.headline}
        lead={project.summary}
        visual={<Screenshot image={project.image} sizes="(max-width: 900px) 100vw, 800px" />}
      >
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link to="/work">Work</Link>
            </li>
            <li aria-current="page">{project.title}</li>
          </ol>
        </nav>
      </PageHeader>

      <Section title="The problem">
        <div className="prose">
          {study.problem.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="study__visit">
          <ExternalLink href={project.url}>Open {project.title}</ExternalLink>
          <p>The demonstration can take up to a minute to start.</p>
        </div>
      </Section>

      <Section tone="deep" wide title={study.flowTitle}>
        <Flow steps={study.flow} />
      </Section>

      <Section title="Highlights">
        <DefinitionList items={study.highlights} columns={2} />
      </Section>

      <Section tone="tint" wide title="Inside the product">
        <div className="gallery">
          {study.gallery.map((image) => (
            <Reveal as="figure" key={image.name}>
              <Screenshot image={image} />
              <figcaption>{image.caption}</figcaption>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section title="Where it stands">
        <div className="prose">
          <p>{study.status}</p>
        </div>
      </Section>

      <CallToAction serviceId={project.service} />

      <Link className="next" to="/work/$projectId" params={{ projectId: next.id }}>
        <span className="container">
          <span>Next project</span>
          <strong>{next.title}</strong>
          <Arrow />
        </span>
      </Link>
    </>
  );
}
