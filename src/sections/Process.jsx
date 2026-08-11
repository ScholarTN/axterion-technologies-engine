import ProcessStep from "../components/ProcessStep.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import { processSteps } from "../data/process.js";

export default function Process() {
  return (
    <section className="section section--dark" id="process">
      <div className="container">
        <Reveal>
          <SectionTitle
            eyebrow="Our Process"
            title="How We Work"
            subtitle="A deliberate, transparent path from first conversation to long-term support."
          />
        </Reveal>
        <div className="process">
          {processSteps.map((step, index) => (
            <Reveal key={step.number} delay={index * 90}>
              <ProcessStep step={step} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
