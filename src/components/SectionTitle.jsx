/** Standard section heading block: eyebrow + title + optional subtitle. */
export default function SectionTitle({ eyebrow, title, subtitle, center = false }) {
  return (
    <div className={`section-title${center ? " section-title--center" : ""}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}
