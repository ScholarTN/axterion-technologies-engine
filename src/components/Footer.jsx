import Logo from "./Logo.jsx";
import { company, navLinks, socials } from "../data/site.js";
import { services } from "../data/services.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <Logo />
            <p className="footer__tagline">{company.tagline}</p>
          </div>

          <div>
            <h4>Navigate</h4>
            <ul>
              {navLinks
                .filter((link) => link.href !== "#home")
                .map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
            </ul>
          </div>

          <div>
            <h4>Services</h4>
            <ul>
              {services.map((service) => (
                <li key={service.id}>
                  <a href={`#${service.id}`}>{service.title}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Contact</h4>
            <ul>
              <li>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
              <li>{company.location}</li>
              <li>
                <a href={company.websiteUrl}>{company.website}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Axterion. All rights reserved.</span>
          <div className="footer__socials">
            {socials.map((social) => (
              <a key={social.label} href={social.url} target="_blank" rel="noreferrer">
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
