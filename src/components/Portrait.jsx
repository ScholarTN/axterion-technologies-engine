import { asset } from "../lib/site-build";

/** Leadership portrait, 4:5. `sizes` describes how wide it is displayed. */
export default function Portrait({ person, sizes = "(max-width: 900px) 300px, 380px" }) {
  const portrait = asset(person.portrait);
  return (
    <picture>
      <source
        type="image/webp"
        srcSet={`${portrait}-480.webp 480w, ${portrait}-900.webp 900w`}
        sizes={sizes}
      />
      <img
        className="portrait"
        src={`${portrait}-480.jpg`}
        width="480"
        height="600"
        loading="lazy"
        decoding="async"
        alt={`${person.name}, ${person.title} of Axterion`}
      />
    </picture>
  );
}
