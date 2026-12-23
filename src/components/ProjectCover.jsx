/** Drawn covers for projects, each based on what the project is about. */

const polar = (radius, degrees) => {
  const angle = ((degrees - 90) * Math.PI) / 180;
  return `${(400 + radius * Math.cos(angle)).toFixed(1)} ${(250 + radius * Math.sin(angle)).toFixed(1)}`;
};

/** A brilliant-cut stone seen from above. */
function Gem() {
  const eight = [0, 1, 2, 3, 4, 5, 6, 7];
  return (
    <g className="cover__turn">
      {eight.map((i) => {
        const a = i * 45;
        return (
          <g key={i}>
            <path
              className={`cover__facet cover__facet--${i % 4}`}
              d={`M${polar(96, a)} ${polar(96, a + 45)} ${polar(150, a + 22.5)}Z`}
            />
            <path
              className={`cover__facet cover__facet--${(i + 2) % 4}`}
              d={`M${polar(96, a)} ${polar(150, a + 22.5)} ${polar(222, a)} ${polar(150, a - 22.5)}Z`}
            />
            <path
              className={`cover__facet cover__facet--${(i + 1) % 4}`}
              d={`M${polar(150, a + 22.5)} ${polar(222, a)} ${polar(222, a + 22.5)}Z`}
            />
            <path
              className={`cover__facet cover__facet--${(i + 3) % 4}`}
              d={`M${polar(150, a + 22.5)} ${polar(222, a + 22.5)} ${polar(222, a + 45)}Z`}
            />
          </g>
        );
      })}
      <path className="cover__table" d={`M${eight.map((i) => polar(96, i * 45)).join(" ")}Z`} />
    </g>
  );
}

/** Routes meeting at one point. */
function Routes() {
  const ends = [
    [70, 110],
    [150, 390],
    [250, 60],
    [330, 440],
    [520, 50],
    [590, 430],
    [700, 130],
    [740, 340],
    [40, 260],
  ];
  return (
    <>
      {ends.map(([x, y], i) => {
        const d = `M${x} ${y}Q${(x + 400) / 2} ${y < 250 ? y - 60 : y + 60} 400 250`;
        return (
          <g key={x}>
            <path className="cover__line" d={d} />
            <path
              className="cover__signal"
              d={d}
              pathLength="100"
              style={{ animationDelay: `${i * -0.7}s` }}
            />
            <circle className="cover__end" cx={x} cy={y} r="7" />
          </g>
        );
      })}
      {[120, 82, 46].map((r) => (
        <circle key={r} className="cover__ring" cx="400" cy="250" r={r} />
      ))}
      <circle className="cover__hub" cx="400" cy="250" r="20" />
    </>
  );
}

/** Pages of a portfolio, fanned out. */
function Pages() {
  return (
    <>
      {[4, 3, 2, 1, 0].map((i) => (
        <g key={i} className="cover__page" style={{ "--index": i }}>
          <path className="cover__sheet" d="M250 120 470 60V400L250 460Z" />
          {i === 0 && (
            <path
              className="cover__print"
              d="M276 146 338 129V203L276 220ZM358 146 444 122M358 170 420 153M276 262 444 216M276 290 444 244M276 318 390 287M276 360 344 341V406L276 425ZM364 336 444 314V380L364 402Z"
            />
          )}
        </g>
      ))}
    </>
  );
}

const covers = { gem: Gem, routes: Routes, pages: Pages };

export default function ProjectCover({ name }) {
  const Drawing = covers[name];
  if (!Drawing) return null;
  return (
    <svg
      className={`cover cover--${name}`}
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <Drawing />
    </svg>
  );
}
