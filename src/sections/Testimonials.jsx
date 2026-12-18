import { useEffect, useState } from "react";
import Reveal from "../components/Reveal.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import { testimonials } from "../data/projects.js";

export default function Testimonials() {
  const [visibleCount, setVisibleCount] = useState(3);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 640px)");
    const updateVisibleCount = () => setVisibleCount(query.matches ? 1 : 3);
    updateVisibleCount();
    query.addEventListener("change", updateVisibleCount);
    return () => query.removeEventListener("change", updateVisibleCount);
  }, []);

  const lastIndex = Math.max(0, testimonials.length - visibleCount);

  useEffect(() => {
    setActiveIndex((current) => Math.min(current, lastIndex));
  }, [lastIndex]);

  const goTo = (index) => setActiveIndex(Math.max(0, Math.min(index, lastIndex)));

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
        <div
          className="testimonials-carousel"
          style={{
            "--testimonial-visible": visibleCount,
            "--testimonial-index": activeIndex,
          }}
        >
          <div className="testimonials-viewport">
            <div className="testimonials-track">
          {testimonials.map((testimonial, index) => (
                <div className="testimonial-slide" key={index}>
                  <Reveal delay={index * 90}>
                    <blockquote className="testimonial-card" style={{ display: "flex", flexDirection: "column", width: "100%" }}>
                      <span className="testimonial-card__mark" aria-hidden="true">“</span>
                      <span style={{ color: "var(--text-on-dark-muted)", fontSize: "0.75rem" }}>
                        Draft for client approval
                      </span>
                      <p>{testimonial.quote}</p>
                      <footer style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                        <span aria-hidden="true" style={{ width: "68px", height: "68px", flex: "0 0 68px", display: "grid", placeItems: "center", borderRadius: "50%", border: "1px solid var(--border-dark)", background: "rgba(255, 255, 255, 0.06)", fontSize: "1rem" }}>
                          {testimonial.initials}
                        </span>
                        <div>
                          <strong>{testimonial.name}</strong>
                          <span>{testimonial.role}</span>
                        </div>
                      </footer>
                    </blockquote>
                  </Reveal>
                </div>
          ))}
            </div>
          </div>
          <div className="testimonials-controls">
            <button
              type="button"
              className="testimonials-arrow"
              onClick={() => goTo(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Show previous reviews"
            >
              <span aria-hidden="true">←</span>
            </button>
            <div className="testimonials-dots" aria-label="Choose a review group">
              {Array.from({ length: lastIndex + 1 }, (_, index) => (
                <button
                  type="button"
                  className={`testimonials-dot${index === activeIndex ? " is-active" : ""}`}
                  onClick={() => goTo(index)}
                  aria-label={`Show review group ${index + 1}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  key={index}
                />
              ))}
            </div>
            <button
              type="button"
              className="testimonials-arrow"
              onClick={() => goTo(activeIndex + 1)}
              disabled={activeIndex === lastIndex}
              aria-label="Show next reviews"
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
