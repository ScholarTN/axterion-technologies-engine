/** Ruled list of titled statements. Accepts items shaped { title | name, text }. */
export default function DefinitionList({ items, columns = 1 }) {
  return (
    <dl className={`definitions${columns === 2 ? " definitions--two" : ""}`}>
      {items.map((item) => (
        <div key={item.title ?? item.name}>
          <dt>{item.title ?? item.name}</dt>
          <dd>{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}
