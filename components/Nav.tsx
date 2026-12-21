"use client";

import { useEffect, useState } from "react";
import { LogoHorizontal } from "./Logo";
import { Icon } from "./Icon";
import { Magnetic } from "./Effects";

const LINKS = [
  ["How it works", "#how"],
  ["Live tracking", "#tracking"],
  ["Prices", "#prices"],
  ["Areas", "#areas"],
  ["FAQ", "#faq"],
] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [fab, setFab] = useState(false);

  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 20);
      setFab(window.scrollY > window.innerHeight * 0.9);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <>
      <header className={`nav${scrolled ? " is-scrolled" : ""}`}>
        <div className="wrap nav-in">
          <a href="#top" className="nav-logo" aria-label="IronXpress home">
            <LogoHorizontal />
          </a>
          <nav className={`nav-links${open ? " is-open" : ""}`} aria-label="Main">
            {LINKS.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
          <Magnetic href="#book">
            Book a pickup <Icon name="arrow" size={18} className="arrow" />
          </Magnetic>
          <button
            className="nav-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </header>
      <a href="#book" className={`btn btn-primary fab${fab ? " show" : ""}`} aria-hidden={!fab} tabIndex={fab ? 0 : -1}>
        Book a pickup
      </a>
    </>
  );
}
