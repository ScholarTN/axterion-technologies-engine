/** Leadership portrait, 4:5. `sizes` describes how wide it is displayed. */
export default function Portrait({ person, sizes = "(max-width: 900px) 300px, 380px" }) {
  return (
    <picture>
      <source
        type="image/webp"
        srcSet={`${person.portrait}-480.webp 480w, ${person.portrait}-900.webp 900w`}
        sizes={sizes}
      />
      <img
        className="portrait"
        src={`${person.portrait}-480.jpg`}
        width="480"
        height="600"
        loading="lazy"
        decoding="async"
        alt={`${person.name}, ${person.title} of Axterion`}
      />
    </picture>
  );
}
