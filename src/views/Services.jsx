import { Link } from "@tanstack/react-router";
import CallToAction from "../components/CallToAction.jsx";
import DefinitionList from "../components/DefinitionList.jsx";
import Monument from "../components/Monument.jsx";
import PageHeader from "../components/PageHeader.jsx";
import Reveal from "../components/Reveal.jsx";
import Section from "../components/Section.jsx";
import ServiceVisual from "../components/ServiceVisual.jsx";
import { industries } from "../data/industries.js";
import { services } from "../data/services.js";

export default function Services() {
  return (
    <>
      <PageHeader
        title="Services"
        lead="Advice, engineering and ongoing support, organized around the business problem and not the tool."
        visual={<Monument />}
      />
      <div className="service-rows">
        {services.map((service) => (
          <Reveal as="section" className="service-row" key={service.id}>
            <div className="service-row__stage">
              <ServiceVisual id={service.id} />
            </div>
            <div className="service-row__text">
              <h2>
                <Link to="/services/$serviceId" params={{ serviceId: service.id }}>
                  {service.title}
                </Link>
              </h2>
              <p>{service.summary}</p>
              <ul>
                {service.items.map((item) => (
                  <li key={item.name}>{item.name}</li>
                ))}
              </ul>
              <span className="text-link" aria-hidden="true">
                Explore {service.title}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
      <Section
        id="industries"
        tone="tint"
        title="Sectors we build for"
        intro="The engineering standard stays the same. What changes is the regulation, the pace and the people using the system."
      >
        <DefinitionList items={industries} columns={2} />
      </Section>
      <CallToAction />
    </>
  );
}
