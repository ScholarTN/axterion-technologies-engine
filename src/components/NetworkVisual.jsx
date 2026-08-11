/**
 * Abstract "connected nodes" technology visual used in the hero and AI section.
 * Purely decorative SVG — no images required.
 */
export default function NetworkVisual({ centerLabel = "AXTERION AI", nodes }) {
  const labels = nodes || ["Business Data", "AI Agents", "Automation", "Analytics", "Human Team"];
  const radius = 150;
  const center = { x: 240, y: 210 };

  const points = labels.map((label, index) => {
    const angle = (Math.PI * 2 * index) / labels.length - Math.PI / 2;
    return {
      label,
      x: center.x + Math.cos(angle) * radius,
      y: center.y + Math.sin(angle) * radius * 0.86,
    };
  });

  return (
    <svg className="network" viewBox="0 0 480 420" role="img" aria-label="Diagram of Axterion AI connected to business data, agents, automation, analytics and teams">
      <defs>
        <radialGradient id="coreGlow" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#1166FF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#1166FF" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx={center.x} cy={center.y} r="150" fill="url(#coreGlow)" />

      <g className="node-ring" style={{ transformOrigin: `${center.x}px ${center.y}px` }}>
        <circle cx={center.x} cy={center.y} r="118" fill="none" stroke="rgba(255,255,255,0.10)" strokeDasharray="3 9" />
        <circle cx={center.x} cy={center.y} r="168" fill="none" stroke="rgba(255,255,255,0.07)" strokeDasharray="2 12" />
      </g>

      {points.map((point) => (
        <line
          key={`line-${point.label}`}
          className="flow"
          x1={center.x}
          y1={center.y}
          x2={point.x}
          y2={point.y}
          stroke="#1166FF"
          strokeOpacity="0.6"
          strokeWidth="1.2"
        />
      ))}

      {points.map((point, index) => (
        <g key={point.label}>
          <circle
            className="pulse"
            cx={point.x}
            cy={point.y}
            r="4"
            fill="#4F8CFF"
            style={{ animationDelay: `${index * 0.4}s` }}
          />
          <text
            x={point.x}
            y={point.y + (point.y < center.y ? -16 : 24)}
            textAnchor="middle"
            fill="#9FB0C9"
            fontSize="11"
            fontFamily="Inter, sans-serif"
            letterSpacing="0.08em"
          >
            {point.label.toUpperCase()}
          </text>
        </g>
      ))}

      <rect
        x={center.x - 72}
        y={center.y - 24}
        width="144"
        height="48"
        rx="10"
        fill="#0B1F3A"
        stroke="#1166FF"
        strokeOpacity="0.7"
      />
      <text
        x={center.x}
        y={center.y + 5}
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="12.5"
        fontFamily="Poppins, Inter, sans-serif"
        letterSpacing="0.14em"
      >
        {centerLabel}
      </text>
    </svg>
  );
}
