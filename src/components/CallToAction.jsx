import { Link } from "@tanstack/react-router";
import Arrow from "./Arrow.jsx";
import Monument from "./Monument.jsx";

/** Closing band. `serviceId` preselects that service in the contact form. */
export default function CallToAction({
  title = "Tell us what you are trying to build or fix",
  text = "We will reply with a clear, honest view of how technology can help.",
  serviceId,
}) {
  return (
    <section className="cta" aria-label="Contact Axterion">
      <Monument />
      <div className="container cta__inner">
        <h2>{title}</h2>
        <div>
          <p>{text}</p>
          <Link
            className="btn btn--white"
            to="/contact"
            search={serviceId ? { service: serviceId } : {}}
          >
            Start a project <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
