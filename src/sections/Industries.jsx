import IndustryCard from "../components/IndustryCard.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import { industries } from "../data/industries.js";

export default function Industries() {
  return (
    <section className="section section--alt" id="industries">
      <div className="container">
        <Reveal>
          <SectionTitle
            eyebrow="Industries"
            title="Technology Across Industries"
            subtitle="Axterion's engineering standard translates across industries. We work with organizations that need technology they can depend on."
          />
        </Reveal>
        <div className="industries-grid">
          {industries.map((industry, index) => (
            <Reveal key={industry.title} delay={index * 70}>
              <IndustryCard industry={industry} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
