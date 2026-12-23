/**
 * One working diagram per service. Each shows how that kind of system behaves;
 * none of them represents real client data. Movement is CSS only (styles/visuals.css).
 */

const signal = (d, delay, key) => (
  <g key={key ?? d}>
    <path className="v-line" d={d} />
    <path className="v-signal" d={d} pathLength="100" style={{ animationDelay: `${delay}s` }} />
  </g>
);

function Consulting() {
  const others = [
    [330, 300],
    [392, 246],
    [446, 330],
    [500, 270],
    [474, 196],
    [556, 338],
    [268, 340],
    [548, 180],
    [400, 358],
    [330, 214],
    [220, 296],
  ];
  const chosen = [
    [152, 118],
    [236, 150],
    [318, 92],
  ];
  return (
    <>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} className="v-grid" d={`M80 ${60 + i * 68}H600M${80 + i * 104} 60V400`} />
      ))}
      <path className="v-line v-line--strong" d="M80 60V400H600" />
      <path className="v-zone" d="M80 60H372L80 262Z" />
      {others.map(([x, y], i) => (
        <circle
          key={i}
          className="v-idle"
          cx={x}
          cy={y}
          r="7"
          style={{ animationDelay: `${i * 0.3}s` }}
        />
      ))}
      <path className="v-route" pathLength="100" d="M152 118 236 150 318 92" />
      {chosen.map(([x, y], i) => (
        <g key={x} className="v-pick" style={{ animationDelay: `${i * 0.7}s` }}>
          <circle cx={x} cy={y} r="19" />
          <text x={x} y={y + 6} textAnchor="middle">
            {i + 1}
          </text>
        </g>
      ))}
      <text className="v-label" x="80" y="40">
        Value
      </text>
      <text className="v-label" x="600" y="432" textAnchor="end">
        Effort
      </text>
    </>
  );
}

function Automation() {
  const inputs = [
    ["Email", 90],
    ["Forms", 200],
    ["Documents", 310],
    ["Messages", 420],
  ];
  return (
    <>
      {inputs.map(([label, y], i) =>
        signal(`M118 ${y}H160C220 ${y} 206 255 262 255`, i * 0.9, label),
      )}
      {signal("M334 255H420", 1.6)}
      {signal("M472 255C520 255 500 150 548 150H566", 2.4)}
      {signal("M472 255C520 255 500 360 548 360H566", 3)}
      {inputs.map(([label, y]) => (
        <g key={label}>
          <rect className="v-box" x="22" y={y - 21} width="96" height="42" />
          <text className="v-text" x="70" y={y + 5} textAnchor="middle">
            {label}
          </text>
        </g>
      ))}
      <path className="v-solid v-breathe" d="M298 210 334 300H262Z" />
      <text className="v-label" x="298" y="336" textAnchor="middle">
        Agent
      </text>
      <path className="v-box v-gate" d="M446 225 476 255 446 285 416 255Z" />
      <path className="v-check" d="m434 255 9 9 16-17" />
      <text className="v-label" x="446" y="336" textAnchor="middle">
        Approval
      </text>
      {[
        ["Reply", 150],
        ["Record", 360],
      ].map(([label, y]) => (
        <g key={label}>
          <rect className="v-box v-box--lit" x="550" y={y - 21} width="74" height="42" />
          <text className="v-text" x="587" y={y + 5} textAnchor="middle">
            {label}
          </text>
        </g>
      ))}
    </>
  );
}

function Web() {
  const layers = ["Interface", "Application", "Data", "Integrations"];
  return (
    <>
      {[...layers].reverse().map((label, reversed) => {
        const i = layers.length - 1 - reversed;
        const y = 108 + i * 84;
        return (
          <g key={label} className="v-layer" style={{ "--level": i }}>
            <path
              className={i === 1 ? "v-plate v-plate--lit" : "v-plate"}
              d={`M250 ${y - 72} 424 ${y} 250 ${y + 72} 76 ${y}Z`}
            />
            {i === 0 && (
              <path
                className="v-detail"
                d={`M250 ${y - 44} 356 ${y} 250 ${y + 44} 144 ${y}ZM197 ${y - 22} 303 ${y + 22}`}
              />
            )}
            {i === 2 && (
              <path
                className="v-detail"
                d={`M163 ${y - 36} 337 ${y + 36}M206 ${y - 54} 380 ${y + 18}M120 ${y - 18} 294 ${y + 54}`}
              />
            )}
            <path className="v-line" d={`M424 ${y}H470`} />
            <text className="v-text" x="482" y={y + 5}>
              {label}
            </text>
          </g>
        );
      })}
      {signal("M250 100V368", 0)}
      {signal("M338 368V100", 1.8)}
    </>
  );
}

function Mobile() {
  return (
    <>
      <rect className="v-box" x="112" y="38" width="204" height="404" rx="26" />
      <path className="v-line" d="M190 60h48" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} className="v-task" style={{ "--index": i }}>
          <rect className="v-row" x="134" y={92 + i * 78} width="160" height="60" />
          <path className="v-detail" d={`M184 ${115 + i * 78}h84M184 ${131 + i * 78}h52`} />
          <circle className="v-pending" cx="160" cy={122 + i * 78} r="10" />
          <path className="v-check v-synced" d={`m154 ${122 + i * 78} 5 5 8-9`} />
        </g>
      ))}
      <path className="v-link" d="M316 240H462" />
      <path className="v-signal v-signal--sync" d="M316 240H462" pathLength="100" />
      <g className="v-server">
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect className="v-box" x="462" y={176 + i * 44} width="118" height="36" />
            <circle className="v-lamp" cx="482" cy={194 + i * 44} r="4" />
          </g>
        ))}
      </g>
      <text className="v-label v-offline" x="389" y="222" textAnchor="middle">
        No signal
      </text>
      <text className="v-label v-online" x="389" y="222" textAnchor="middle">
        Syncing
      </text>
    </>
  );
}

function Social() {
  const lanes = [
    [
      "Plan",
      [
        [0, 2],
        [7, 2],
        [14, 2],
      ],
    ],
    [
      "Produce",
      [
        [2, 4],
        [9, 4],
        [16, 3],
      ],
    ],
    [
      "Publish",
      [
        [5, 1],
        [7, 1],
        [10, 1],
        [12, 1],
        [14, 1],
        [17, 1],
        [19, 1],
      ],
    ],
    [
      "Report",
      [
        [6, 1],
        [13, 1],
        [20, 1],
      ],
    ],
  ];
  return (
    <>
      {Array.from({ length: 22 }, (_, i) => (
        <path key={i} className={i % 7 ? "v-grid" : "v-line"} d={`M${126 + i * 22} 74V406`} />
      ))}
      {[0, 1, 2].map((week) => (
        <text key={week} className="v-label" x={126 + week * 154} y="54">
          Week {week + 1}
        </text>
      ))}
      {lanes.map(([label, blocks], lane) => (
        <g key={label}>
          <text className="v-text" x="24" y={126 + lane * 80}>
            {label}
          </text>
          {blocks.map(([start, days]) => (
            <rect
              key={start}
              className="v-block"
              x={128 + start * 22}
              y={98 + lane * 80}
              width={days * 22 - 4}
              height="46"
              style={{ animationDelay: `${(start / 21) * 9 - 9}s` }}
            />
          ))}
        </g>
      ))}
      <path className="v-playhead" d="M126 66V414" />
    </>
  );
}

const visuals = {
  "ai-consulting": Consulting,
  "ai-automation": Automation,
  "web-development": Web,
  "mobile-development": Mobile,
  "social-media": Social,
};

export default function ServiceVisual({ id }) {
  const Drawing = visuals[id];
  if (!Drawing) return null;
  return (
    <svg className="visual" viewBox="0 0 640 480" aria-hidden="true">
      <Drawing />
    </svg>
  );
}
