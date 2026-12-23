import { Link } from "@tanstack/react-router";
import Arrow from "../components/Arrow.jsx";
import CallToAction from "../components/CallToAction.jsx";
import ProcessBuild from "../components/ProcessBuild.jsx";
import ProjectGrid from "../components/ProjectGrid.jsx";
import Reveal from "../components/Reveal.jsx";
import ServiceExplorer from "../components/ServiceExplorer.jsx";
import Tower from "../components/Tower.jsx";

const statement =
  "We build technology for ambitious organizations, wherever they operate. Our work starts with how a business runs and ends with systems its people can depend on.";

/** Beside the text on wide screens, below it on tall ones. */
const heroFrame = (aspect) =>
  aspect > 1.05
    ? {
        offset: [Math.min(0.46, 0.26 + aspect * 0.1), -0.14],
        zoom: Math.min(4.4, 1.7 + aspect * 1.6),
      }
    : { offset: [0, -0.55], zoom: 1.15 + aspect * 0.95 };

export default function Home() {
  return (
    <>
      <section className="hero">
        <Tower className="hero__tower" frame={heroFrame} />
        <div className="container hero__inner">
          <h1>Engineering Intelligent Growth</h1>
          <p>
            Axterion designs, builds and supports software, automation and AI systems for businesses
            that intend to rely on them for years.
          </p>
          <div className="actions">
            <Link className="btn btn--primary" to="/contact">
              Start a project <Arrow />
            </Link>
            <Link className="btn btn--on-navy" to="/services">
              View services
            </Link>
          </div>
        </div>
      </section>

      <section className="statement" aria-label="About Axterion">
        <div className="container">
          <p>
            {statement.split(" ").map((word, index, words) => (
              <span key={index} style={{ "--at": index / words.length }}>
                {word}{" "}
              </span>
            ))}
          </p>
          <Link className="text-link" to="/about">
            About Axterion
          </Link>
        </div>
      </section>

      <section id="services" className="practice" aria-labelledby="services-title">
        <div className="container">
          <Reveal className="practice__head">
            <h2 id="services-title">What we do</h2>
            <Link className="text-link" to="/services">
              View all services
            </Link>
          </Reveal>
          <ServiceExplorer />
        </div>
      </section>

      <ProcessBuild />

      <section className="section" aria-labelledby="work-title">
        <div className="container">
          <Reveal className="practice__head">
            <h2 id="work-title">Selected work</h2>
            <Link className="text-link" to="/work">
              View all work
            </Link>
          </Reveal>
          <ProjectGrid />
        </div>
      </section>

      <CallToAction />
    </>
  );
}
