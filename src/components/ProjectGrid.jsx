import { Link } from "@tanstack/react-router";
import ProjectImage from "./ProjectImage.jsx";
import Reveal from "./Reveal.jsx";
import { projects } from "../data/projects.js";

/** Homepage selection of work. */
export default function ProjectGrid() {
  return (
    <ul className="projects">
      {projects.map((project) => (
        <Reveal as="li" key={project.title}>
          <div className="projects__cover">
            <ProjectImage project={project} sizes="(max-width: 640px) 100vw, 600px" />
          </div>
          <div className="projects__text">
            <h3>
              {project.study ? (
                <Link to="/work/$projectId" params={{ projectId: project.id }}>
                  {project.title}
                </Link>
              ) : (
                project.title
              )}
            </h3>
            <p className="projects__type">{project.category}</p>
            <p>{project.summary}</p>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}
