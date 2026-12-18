import Reveal from "../components/Reveal.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import { projects } from "../data/projects.js";

export default function Projects() {
  return (
    <section className="section section--projects" id="projects">
      <div className="container">
        <Reveal>
          <SectionTitle
            eyebrow="Selected Work"
            title="Projects That Move Businesses Forward"
            subtitle="A selection of the systems, platforms, and digital experiences we are building with care and purpose."
          />
        </Reveal>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <Reveal key={project.number} delay={index * 90}>
              <article className="project-card">
                <div className="project-card__visual" aria-hidden="true">
                  <span>{project.number} · {project.initials}</span>
                  <i />
                  <i />
                  <i />
                </div>
                <div className="project-card__body">
                  <span className="project-card__category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <div className="project-card__outcome">
                    <span>Project focus</span>
                    <strong>{project.focus}</strong>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
