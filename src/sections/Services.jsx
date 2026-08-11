import Reveal from "../components/Reveal.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import { services } from "../data/services.js";

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <Reveal>
          <SectionTitle
            eyebrow="Services"
            title="What We Build"
            subtitle="Technology solutions engineered around real business problems."
          />
        </Reveal>
        <div className="services-grid">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 80}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
