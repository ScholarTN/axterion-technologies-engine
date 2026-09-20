import Reveal from "../components/Reveal.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import { testimonials } from "../data/projects.js";

export default function Testimonials() {
  return (
    <section className="section section--dark testimonials" id="testimonials">
      <div className="container">
        <Reveal>
          <SectionTitle
            eyebrow="Client Perspective"
            title="What Our Clients Say"
            subtitle="Lasting partnerships are built on clear communication, thoughtful work, and meaningful outcomes."
          />
        </Reveal>
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <Reveal key={index} delay={index * 90}>
              <blockquote className="testimonial-card">
                <span className="testimonial-card__mark" aria-hidden="true">“</span>
                <p>{testimonial.quote}</p>
                <footer>
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.role}</span>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
