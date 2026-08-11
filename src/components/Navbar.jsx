import { useEffect, useState } from "react";
import Logo from "./Logo.jsx";
import Button from "./Button.jsx";
import { navLinks } from "../data/site.js";

/** Sticky navbar: transparent over the hero, solid once the page is scrolled. */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={`navbar ${scrolled || open ? "navbar--scrolled" : "navbar--top"}`}>
        <div className="container navbar__inner">
          <a href="#home" aria-label="Axterion home">
            <Logo />
          </a>

          <nav className="navbar__links" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a key={link.href} className="navbar__link" href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="navbar__cta">
            <Button href="#contact" variant="primary">
              Start a Project
            </Button>
          </div>

          <button
            type="button"
            className="navbar__toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <div id="mobile-menu" className={`mobile-menu${open ? " is-open" : ""}`} hidden={!open}>
        <div className="container">
          <nav aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
          </nav>
          <Button href="#contact" variant="primary" onClick={() => setOpen(false)}>
            Start a Project
          </Button>
        </div>
      </div>
    </>
  );
}
