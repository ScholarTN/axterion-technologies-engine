import { useId } from "react";
import Reveal from "./Reveal.jsx";

/**
 * Standard section: heading in the margin column, content in the main column.
 * `tone` is "plain", "tint" or "navy". `wide` stacks the heading above the content.
 */
export default function Section({
  id,
  title,
  intro,
  action,
  tone = "plain",
  wide = false,
  children,
}) {
  const headingId = useId();
  return (
    <section id={id} className={`section section--${tone}`} aria-labelledby={headingId}>
      <div className={`container ${wide ? "section__stack" : "section__split"}`}>
        <Reveal className="section__head">
          <h2 id={headingId}>{title}</h2>
          {intro && <p>{intro}</p>}
          {action}
        </Reveal>
        <div className="section__body">{children}</div>
      </div>
    </section>
  );
}
