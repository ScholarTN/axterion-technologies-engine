import Reveal from "../components/Reveal.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import { values } from "../data/site.js";

export default function Values() {
  return (
    <section className="section" id="values">
      <div className="container">
        <Reveal>
          <SectionTitle eyebrow="Core Values" title="What We Stand For" />
        </Reveal>
        <div className="values-list">
          {values.map((value, index) => (
            <Reveal className="value-row reveal" key={value.title} delay={index * 60}>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
