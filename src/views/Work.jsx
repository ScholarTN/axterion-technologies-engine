import { Link } from "@tanstack/react-router";
import CallToAction from "../components/CallToAction.jsx";
import ExternalLink from "../components/ExternalLink.jsx";
import PageHeader from "../components/PageHeader.jsx";
import ProjectImage from "../components/ProjectImage.jsx";
import Reveal from "../components/Reveal.jsx";
import Section from "../components/Section.jsx";
import { portfolios, projects } from "../data/projects.js";
import { findService } from "../data/services.js";

export default function Work() {
  return (
    <>
      <PageHeader
        title="Work"
        lead="Platforms, simulators and websites, from freight operations to city planning."
      />
      <section className="section" aria-label="Projects">
        <div className="container">
          {projects.map((project) => {
            const service = findService(project.service);
            return (
              <Reveal
                as="article"
                className={`project${project.image ? " project--screenshot" : ""}`}
                key={project.title}
              >
                <div className="project__cover">
                  <ProjectImage project={project} />
                </div>
                <h2>{project.title}</h2>
                <div className="project__body">
                  <p className="project__summary">{project.summary}</p>
                  <div className="project__links">
                    {project.study && (
                      <Link
                        className="text-link"
                        to="/work/$projectId"
                        params={{ projectId: project.id }}
                      >
                        How {project.title} works
                      </Link>
                    )}
                    {project.url && (
                      <ExternalLink href={project.url}>Open {project.title}</ExternalLink>
                    )}
                  </div>
                </div>
                <dl>
                  <div>
                    <dt>Type</dt>
                    <dd>{project.category}</dd>
                  </div>
                  <div>
                    <dt>Scope</dt>
                    <dd>{project.scope.join(", ")}</dd>
                  </div>
                  <div>
                    <dt>Service</dt>
                    <dd>
                      <Link to="/services/$serviceId" params={{ serviceId: service.id }}>
                        {service.title}
                      </Link>
                    </dd>
                  </div>
                </dl>
              </Reveal>
            );
          })}
        </div>
      </section>
      <Section tone="tint" wide title="Portfolios">
        <ul className="projects">
          {portfolios.map((portfolio) => (
            <Reveal as="li" key={portfolio.title}>
              <div className="projects__cover">
                <ProjectImage project={portfolio} sizes="(max-width: 640px) 100vw, 600px" />
              </div>
              <div className="projects__text">
                <h3>{portfolio.title}</h3>
                <p className="projects__summary">{portfolio.summary}</p>
              </div>
              <ExternalLink href={portfolio.url}>View portfolio</ExternalLink>
            </Reveal>
          ))}
        </ul>
      </Section>
      <CallToAction />
    </>
  );
}
