"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Adds .js to <html> and fades in every [data-reveal] element as it scrolls into view. */
export function RevealObserver() {
  useEffect(() => {
    document.documentElement.classList.add("js");
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

/** A link styled as a button that leans toward the pointer. */
export function Magnetic({
  href,
  className = "btn btn-primary",
  children,
  strength = 0.28,
}: {
  href: string;
  className?: string;
  children: ReactNode;
  strength?: number;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--x", `${(e.clientX - r.left - r.width / 2) * strength}px`);
      el.style.setProperty("--y", `${(e.clientY - r.top - r.height / 2) * strength}px`);
    };
    const leave = () => {
      el.style.setProperty("--x", "0px");
      el.style.setProperty("--y", "0px");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [strength]);
  return (
    <a ref={ref} href={href} className={className}>
      {children}
    </a>
  );
}

/** Calls onProgress(0..1) as the element scrolls through the viewport (rAF-throttled). */
export function useScrollProgress<T extends HTMLElement>(onProgress: (p: number) => void, mode: "pin" | "pass" = "pin") {
  const ref = useRef<T>(null);
  const cb = useRef(onProgress);
  useEffect(() => {
    cb.current = onProgress;
  });
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = mode === "pin" ? -r.top / Math.max(1, r.height - vh) : (vh * 0.85 - r.top) / (r.height + vh * 0.3);
      cb.current(Math.min(1, Math.max(0, p)));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, [mode]);
  return ref;
}
