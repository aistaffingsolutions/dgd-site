import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import LogoMark from "./LogoMark.jsx";
import "./Nav.css";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <nav className={`nav${scrolled ? " nav--scrolled" : ""}`} aria-label="Main navigation">
      <div className="container nav__inner">
        <Link to="/" className="nav__wordmark" onClick={close} aria-label="Doing Good Digitally — home">
          <LogoMark size={28} />
          <span>Doing Good Digitally</span>
        </Link>

        <div className="nav__desktop">
          <NavLink to="/" end className={({ isActive }) => `nav__link${isActive ? " nav__link--active" : ""}`}>Home</NavLink>
          <NavLink to="/mission" className={({ isActive }) => `nav__link${isActive ? " nav__link--active" : ""}`}>Our Mission</NavLink>
          <NavLink to="/eli" className={({ isActive }) => `nav__link${isActive ? " nav__link--active" : ""}`}>Eli</NavLink>
          <a href="https://wa.me/353874099266?text=Hi%20there%2C%20I%27d%20love%20to%20get%20Eli%20for%20my%20parish%20%F0%9F%99%8F" target="_blank" rel="noopener noreferrer" className="nav__cta">
            Get in touch
          </a>
        </div>

        <button
          className="nav__hamburger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(p => !p)}
        >
          <span className={`bar${open ? " bar--1-open" : ""}`} />
          <span className={`bar${open ? " bar--2-open" : ""}`} />
          <span className={`bar${open ? " bar--3-open" : ""}`} />
        </button>
      </div>

      <div className={`nav__drawer${open ? " nav__drawer--open" : ""}`} aria-hidden={!open}>
        <NavLink to="/" end className={({ isActive }) => `nav__mobile-link${isActive ? " nav__link--active" : ""}`} onClick={close}>Home</NavLink>
        <NavLink to="/mission" className={({ isActive }) => `nav__mobile-link${isActive ? " nav__link--active" : ""}`} onClick={close}>Our Mission</NavLink>
        <NavLink to="/eli" className={({ isActive }) => `nav__mobile-link${isActive ? " nav__link--active" : ""}`} onClick={close}>Eli</NavLink>
        <a href="https://wa.me/353874099266?text=Hi%20there%2C%20I%27d%20love%20to%20get%20Eli%20for%20my%20parish%20%F0%9F%99%8F" target="_blank" rel="noopener noreferrer" className="nav__mobile-cta" onClick={close}>
          Get in touch
        </a>
      </div>
    </nav>
  );
}
