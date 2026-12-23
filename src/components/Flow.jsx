/** An ordered path of steps, joined by a line: horizontal on wide screens, vertical on small ones. */
export default function Flow({ steps }) {
  return (
    <ol className="flow" style={{ "--steps": steps.length }}>
      {steps.map((step) => (
        <li key={step.label}>
          <h3>{step.label}</h3>
          <p>{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
