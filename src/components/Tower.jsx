import { useEffect, useRef, useState } from "react";
import Monument from "./Monument.jsx";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Canvas for the 3D mark. Loads its renderer after the page is interactive and
 * falls back to the flat mark where WebGL is unavailable.
 * `frame(aspect)` positions the structure; `state` drives it (see lib/tower.js).
 * Pass `initial`, `frame` and `ground` as constants: they are read once.
 */
export default function Tower({ className = "", frame, ground, initial, state }) {
  const host = useRef(null);
  const tower = useRef(null);
  const latest = useRef(state);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let cancelled = false;
    // A lost context cannot be reused, so every mount gets a canvas of its own.
    const canvas = document.createElement("canvas");
    host.current.prepend(canvas);
    import("../lib/tower.js")
      .then(({ createTower }) => {
        if (cancelled) return;
        tower.current = createTower(canvas, { frame, ground, initial, still: reducedMotion() });
        if (latest.current) tower.current?.set(latest.current);
        setStatus(tower.current ? "ready" : "flat");
      })
      .catch(() => !cancelled && setStatus("flat"));
    return () => {
      cancelled = true;
      tower.current?.destroy();
      tower.current = null;
      canvas.remove();
    };
  }, [frame, ground, initial]);

  useEffect(() => {
    latest.current = state;
    if (state) tower.current?.set(state);
  }, [state]);

  return (
    <div ref={host} className={`tower tower--${status} ${className}`.trim()} aria-hidden="true">
      {status === "flat" && <Monument />}
    </div>
  );
}
