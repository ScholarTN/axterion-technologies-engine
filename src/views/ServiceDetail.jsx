import { Link } from "@tanstack/react-router";
import Arrow from "../components/Arrow.jsx";
import CallToAction from "../components/CallToAction.jsx";
import DefinitionList from "../components/DefinitionList.jsx";
import Flow from "../components/Flow.jsx";
import PageHeader from "../components/PageHeader.jsx";
import Section from "../components/Section.jsx";
import ServiceVisual from "../components/ServiceVisual.jsx";
import { services } from "../data/services.js";

export default function ServiceDetail({ service }) {
  const next = services[(services.indexOf(service) + 1) % services.length];

  return (
    <>
      <PageHeader
        title={service.headline}
        lead={service.intro}
        visual={<ServiceVisual id={service.id} />}
      >
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link to="/services">Services</Link>
            </li>
            <li aria-current="page">{service.title}</li>
          </ol>
        </nav>
      </PageHeader>

      <Section tone="deep" wide title={service.flowTitle}>
        <Flow steps={service.flow} />
      </Section>

      <Section title="What this covers">
        <DefinitionList items={service.items} columns={2} />
      </Section>

      <Section tone="tint" title="When to call us">
        <ul className="fit-list">
          {service.fit.map((situation) => (
            <li key={situation}>{situation}</li>
          ))}
        </ul>
      </Section>

      <CallToAction title={`Talk to us about ${service.title}`} serviceId={service.id} />

      <Link className="next" to="/services/$serviceId" params={{ serviceId: next.id }}>
        <span className="container">
          <span>Next service</span>
          <strong>{next.title}</strong>
          <Arrow />
        </span>
      </Link>
    </>
  );
}
