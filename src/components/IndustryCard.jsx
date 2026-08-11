import Icon from "./Icon.jsx";

/** A single industry card. Content comes from src/data/industries.js */
export default function IndustryCard({ industry }) {
  return (
    <article className="industry-card">
      <div className="industry-card__icon">
        <Icon name={industry.icon} />
      </div>
      <h3>{industry.title}</h3>
      <p>{industry.description}</p>
    </article>
  );
}
