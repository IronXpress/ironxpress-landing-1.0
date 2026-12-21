"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { LogoHorizontal } from "./Logo";
import { Icon } from "./Icon";

const LINKS = [
  ["How it works", "#how"],
  ["Live tracking", "#tracking"],
  ["Prices", "#prices"],
  ["Areas", "#areas"],
  ["FAQ", "#faq"],
] as const;

/** Vertical point (px from the top of the viewport) used to decide what the nav is floating over. */
const PROBE_Y = 44;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [overLight, setOverLight] = useState(false);
  const [open, setOpen] = useState(false);
  const [fab, setFab] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  const linksRef = useRef<HTMLElement>(null);
  const lensRef = useRef<HTMLSpanElement>(null);

  // Scroll state: shrink, light/dark glass, active section, floating button.
  useEffect(() => {
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setFab(y > window.innerHeight * 0.9);

      const light = Array.from(document.querySelectorAll<HTMLElement>(".light")).some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= PROBE_Y && r.bottom >= PROBE_Y;
      });
      setOverLight(light);

      let current: string | null = null;
      for (const [, href] of LINKS) {
        const el = document.querySelector<HTMLElement>(href);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = href;
      }
      setActive(current);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  // Close the mobile menu on Escape.
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open]);

  // Slide the glass lens under the hovered link, or rest it on the active section.
  const placeLens = useCallback(() => {
    const lens = lensRef.current;
    const links = linksRef.current;
    if (!lens || !links) return;
    const target = hovered ?? active;
    const a = target ? links.querySelector<HTMLAnchorElement>(`a[href="${target}"]`) : null;
    if (!a || getComputedStyle(links).flexDirection === "column") {
      lens.style.opacity = "0";
      return;
    }
    lens.style.opacity = "1";
    lens.style.setProperty("--lx", `${a.offsetLeft}px`);
    lens.style.setProperty("--lw", `${a.offsetWidth}px`);
  }, [hovered, active]);

  useEffect(() => {
    placeLens();
    window.addEventListener("resize", placeLens);
    return () => window.removeEventListener("resize", placeLens);
  }, [placeLens]);

  const cls = ["nav", scrolled && "is-scrolled", overLight && "is-light", open && "is-open"].filter(Boolean).join(" ");

  return (
    <>
      <header className={cls}>
        <div className="nav-pill">
          <a href="#top" className="nav-logo" aria-label="IronXpress home">
            <LogoHorizontal color={overLight ? "var(--navy)" : "#fff"} />
          </a>

          <nav
            ref={linksRef}
            className="nav-links"
            aria-label="Main"
            onPointerLeave={() => setHovered(null)}
          >
            <span className="nav-lens" ref={lensRef} aria-hidden="true" />
            {LINKS.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className={active === href ? "is-active" : undefined}
                aria-current={active === href ? "true" : undefined}
                onPointerEnter={() => setHovered(href)}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            ))}
            <a href="#app" className="nav-links-app" onClick={() => setOpen(false)}>
              Get the app
            </a>
          </nav>

          <div className="nav-cta">
            <a href="#app" className="btn btn-glass nav-app">
              <Icon name="phone" size={17} /> Get the app
            </a>
            <a href="#book" className="btn btn-primary btn-gloss">
              Book a pickup <Icon name="arrow" size={18} className="arrow" />
            </a>
          </div>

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
      <a href="#book" className={`btn btn-primary btn-gloss fab${fab ? " show" : ""}`} aria-hidden={!fab} tabIndex={fab ? 0 : -1}>
        Book a pickup
      </a>
    </>
  );
}
