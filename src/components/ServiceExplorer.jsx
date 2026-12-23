import { useState } from "react";
import { Link } from "@tanstack/react-router";
import Arrow from "./Arrow.jsx";
import ServiceVisual from "./ServiceVisual.jsx";
import { services } from "../data/services.js";

/**
 * Homepage service index. On wide screens the diagram beside the list follows the
 * row being pointed at or focused; on small screens each service shows its own.
 */
export default function ServiceExplorer() {
  const [active, setActive] = useState(services[0].id);
  return (
    <ul className="explorer">
      {services.map((service) => (
        <li key={service.id} className={active === service.id ? "is-active" : undefined}>
          <Link
            to="/services/$serviceId"
            params={{ serviceId: service.id }}
            onPointerEnter={() => setActive(service.id)}
            onFocus={() => setActive(service.id)}
          >
            <h3>{service.title}</h3>
            <Arrow />
            <p>{service.summary}</p>
          </Link>
          <div className="explorer__stage">
            <ServiceVisual id={service.id} />
          </div>
        </li>
      ))}
    </ul>
  );
}
