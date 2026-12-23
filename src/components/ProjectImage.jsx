import ProjectCover from "./ProjectCover.jsx";
import { asset } from "../lib/site-build";

/** A project screenshot (16:10). `image.widths` lists the saved sizes if they differ. */
export function Screenshot({ image, sizes = "(max-width: 900px) 100vw, 1200px" }) {
  const widths = image.widths ?? [800, 1600, 2400];
  const file = (width) => asset(`/images/work/${image.name}-${width}.webp`);
  return (
    <img
      className="screenshot"
      src={file(widths[1])}
      srcSet={widths.map((width) => `${file(width)} ${width}w`).join(", ")}
      sizes={sizes}
      width="1600"
      height="1000"
      loading="lazy"
      decoding="async"
      alt={image.alt}
    />
  );
}

/** A project's screenshot, or its drawn cover where there is none. */
export default function ProjectImage({ project, sizes }) {
  return project.image ? (
    <Screenshot image={project.image} sizes={sizes} />
  ) : (
    <ProjectCover name={project.cover} />
  );
}
