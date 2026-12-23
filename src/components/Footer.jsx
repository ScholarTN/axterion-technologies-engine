import { Link } from "@tanstack/react-router";
import Logo from "./Logo.jsx";
import { company, navLinks, socials, whatsappUrl } from "../data/site.js";
import { services } from "../data/services.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link to="/" aria-label="Axterion home">
              <Logo />
            </Link>
            <p>{company.tagline}</p>
          </div>

          <nav aria-labelledby="footer-services">
            <h2 id="footer-services">Services</h2>
            <ul>
              {services.map((service) => (
                <li key={service.id}>
                  <Link to="/services/$serviceId" params={{ serviceId: service.id }}>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-company">
            <h2 id="footer-company">Company</h2>
            <ul>
              {[...navLinks, { label: "Contact", to: "/contact" }].map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2>Contact</h2>
            <ul>
              <li>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
              <li>
                <a href={whatsappUrl} target="_blank" rel="noreferrer">
                  WhatsApp {company.whatsapp.label}
                </a>
              </li>
              <li>{company.location}</li>
            </ul>
          </div>
        </div>

        <div className="footer__base">
          <p>© {new Date().getFullYear()} Axterion. All rights reserved.</p>
          <ul>
            {socials.map((social) => (
              <li key={social.label}>
                <a href={social.url} target="_blank" rel="noreferrer">
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
