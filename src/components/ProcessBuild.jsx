import { useEffect, useRef, useState } from "react";
import Tower from "./Tower.jsx";
import { processSteps } from "../data/site.js";

const clamp = (value) => Math.min(1, Math.max(0, value));
const initial = { outline: 0.02, build: 0, core: 0, signal: 1 };
const finished = { outline: 0, build: 1, core: 1, signal: 1 };
const ground = [7, 21, 40];
const frame = (aspect) => ({ offset: [0, -0.06], zoom: Math.min(3.1, 3.1 * aspect) });

/** What the structure looks like at each point of the scroll, from 0 to the number of steps. */
const stateAt = (position) => ({
  outline: Math.max(0.02, clamp((position - 0.8) / 0.9)) * (1 - clamp((position - 3) / 0.8)),
  build: clamp((position - 1.9) / 1.1),
  core: clamp((position - 3) / 0.5),
  signal: position < 1 ? 1 : clamp((position - 3.9) / 0.5),
});

/**
 * The five stages of a project, told by building the mark as the reader scrolls:
 * the site, the drawing, the structure, the lights, the running system.
 * Without room or with reduced motion it is a plain list beside the finished form.
 */
export default function ProcessBuild() {
  const track = useRef(null);
  const [pinned, setPinned] = useState(false);
  const [state, setState] = useState(initial);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const suitable = window.matchMedia(
      "(prefers-reduced-motion: no-preference) and (min-height: 600px)",
    );
    const update = () => {
      if (!suitable.matches) return;
      const { top, height } = track.current.getBoundingClientRect();
      const travelled = clamp(-top / (height - window.innerHeight));
      const position = travelled * processSteps.length;
      setActive(Math.min(processSteps.length - 1, Math.floor(position)));
      setState(stateAt(position));
    };
    const apply = () => {
      setPinned(suitable.matches);
      if (!suitable.matches) setState(finished);
    };
    apply();
    // Measure after the pinned layout has been applied.
    const first = requestAnimationFrame(update);
    suitable.addEventListener("change", apply);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(first);
      suitable.removeEventListener("change", apply);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section
      ref={track}
      id="process"
      className={`process${pinned ? " process--pinned" : ""}`}
      aria-labelledby="process-title"
    >
      <div className="process__view">
        <Tower
          className="process__tower"
          frame={frame}
          ground={ground}
          initial={initial}
          state={state}
        />
        <div className="container process__text">
          <h2 id="process-title">How we work</h2>
          <ol>
            {processSteps.map((step, index) => (
              <li
                key={step.title}
                className={index === active ? "is-active" : index < active ? "is-done" : undefined}
              >
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
