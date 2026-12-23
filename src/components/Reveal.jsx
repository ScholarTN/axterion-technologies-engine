import { useEffect, useRef } from "react";

/**
 * Eases content in the first time it is scrolled to.
 * Content is visible in the server-rendered HTML and is only hidden once the
 * script knows it sits below the fold, so nothing depends on JavaScript.
 */
export default function Reveal({ as: Tag = "div", className = "", children, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    if (element.getBoundingClientRect().top < window.innerHeight) return undefined;

    element.classList.add("is-waiting");
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Also release anything already scrolled past, e.g. after an anchor jump.
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          element.classList.remove("is-waiting");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      element.classList.remove("is-waiting");
    };
  }, []);

  return (
    <Tag ref={ref} className={`reveal ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}
