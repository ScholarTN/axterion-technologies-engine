import Reveal from "../components/Reveal.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import { differentiators } from "../data/site.js";

export default function WhyAxterion() {
  return (
    <section className="section" id="why">
      <div className="container">
        <Reveal>
          <SectionTitle eyebrow="Why Axterion" title="Why Choose Axterion?" />
        </Reveal>
        <div className="why-grid">
          {differentiators.map((item, index) => (
            <Reveal className="why-item reveal" key={item.title} delay={index * 70}>
              <span className="why-item__index">0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
