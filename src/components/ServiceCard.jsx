/** A single service card. Content comes from src/data/services.js */
export default function ServiceCard({ service }) {
  return (
    <article className="service-card" id={service.id}>
      <span className="service-card__num">{service.number}</span>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <ul className="service-card__items">
        {service.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <a className="service-card__cta" href="#contact">
        {service.cta}
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </a>
    </article>
  );
}
