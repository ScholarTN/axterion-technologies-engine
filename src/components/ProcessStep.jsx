/** One step of the "How We Work" timeline. */
export default function ProcessStep({ step }) {
  return (
    <div className="process-step">
      <span className="process-step__num">{step.number}</span>
      <div>
        <h3>{step.title}</h3>
        <p>{step.text}</p>
      </div>
    </div>
  );
}
