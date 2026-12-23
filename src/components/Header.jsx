import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import Logo from "./Logo.jsx";
import { company, navLinks, whatsappUrl } from "../data/site.js";
import { services } from "../data/services.js";

/**
 * Site header. Transparent over the navy opening of each page, solid once scrolled.
 * `open` is null, "services" (desktop panel) or "menu" (small-screen menu).
 */
export default function Header() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(null);
  const headerRef = useRef(null);
  const servicesButton = useRef(null);
  const menuButton = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(null), [pathname]);

  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setOpen(null);
      (open === "menu" ? menuButton : servicesButton).current?.focus();
    };
    const onOutside = (event) => {
      if (!headerRef.current?.contains(event.target)) setOpen(null);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
    };
  }, [open]);

  // The small-screen menu covers the page, so hold the page still behind it
  // and let it go if the window grows past the point where the menu exists.
  useEffect(() => {
    if (open !== "menu") return undefined;
    const covered = document.querySelectorAll("#main, .footer");
    covered.forEach((element) => (element.inert = true));
    document.documentElement.classList.add("is-locked");
    const wide = window.matchMedia("(min-width: 901px)");
    const onWide = () => wide.matches && setOpen(null);
    wide.addEventListener("change", onWide);
    return () => {
      covered.forEach((element) => (element.inert = false));
      document.documentElement.classList.remove("is-locked");
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const toggle = (name) => setOpen((current) => (current === name ? null : name));
  const close = () => setOpen(null);
  const overlay = !scrolled && !open;

  return (
    <header ref={headerRef} className={`header${overlay ? " header--overlay" : ""}`}>
      <div className="container header__bar">
        <Link to="/" className="header__home" aria-label="Axterion home" onClick={close}>
          <Logo />
        </Link>

        <nav className="header__nav" aria-label="Main">
          <button
            ref={servicesButton}
            type="button"
            className="header__link"
            aria-expanded={open === "services"}
            aria-controls="services-panel"
            data-active={pathname.startsWith("/services") || undefined}
            onClick={() => toggle("services")}
          >
            Services
            <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
              <path d="M1.5 3.5 5 7l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
          {navLinks.slice(1).map((link) => (
            <Link key={link.to} to={link.to} className="header__link" onClick={close}>
              {link.label}
            </Link>
          ))}
          <Link to="/contact" className="btn btn--primary btn--compact" onClick={close}>
            Start a project
          </Link>
        </nav>

        <button
          ref={menuButton}
          type="button"
          className="header__toggle"
          aria-expanded={open === "menu"}
          aria-controls="site-menu"
          onClick={() => toggle("menu")}
        >
          <span className="header__toggle-label">{open === "menu" ? "Close" : "Menu"}</span>
          <span className="header__toggle-icon" aria-hidden="true" />
        </button>
      </div>

      <div id="services-panel" className={`panel${open === "services" ? " is-open" : ""}`}>
        <div className="container panel__inner">
          <div>
            <p className="panel__title">Services</p>
            <Link to="/services" className="text-link" onClick={close}>
              View all services
            </Link>
          </div>
          <ul>
            {services.map((service) => (
              <li key={service.id}>
                <Link to="/services/$serviceId" params={{ serviceId: service.id }} onClick={close}>
                  <strong>{service.title}</strong>
                  <span>{service.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div id="site-menu" className={`menu${open === "menu" ? " is-open" : ""}`}>
        <nav className="container menu__inner" aria-label="Mobile">
          <ul className="menu__primary">
            {[...navLinks, { label: "Contact", to: "/contact" }].map((link) => (
              <li key={link.to}>
                <Link to={link.to} onClick={close}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="menu__secondary">
            {services.map((service) => (
              <li key={service.id}>
                <Link to="/services/$serviceId" params={{ serviceId: service.id }} onClick={close}>
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
          <p className="menu__contact">
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </p>
        </nav>
      </div>
    </header>
  );
}
