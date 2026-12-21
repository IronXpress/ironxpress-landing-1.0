"use client";

import { useEffect, useState } from "react";
import { IronIcon } from "./Logo";
import { DEFAULT_IRON, DEFAULT_PALETTE, IRONS, PALETTES, type IronId, type PaletteId } from "@/lib/theme";

/** Floating panel for presenting the brand options: switch palette and iron live across the whole site. */
export function BrandSwitcher() {
  const [palette, setPalette] = useState<PaletteId>(DEFAULT_PALETTE);
  const [iron, setIron] = useState<IronId>(DEFAULT_IRON);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(true);

  // Pick up whatever the boot script applied (from the URL or the saved choice).
  useEffect(() => {
    const d = document.documentElement;
    setPalette((d.dataset.palette as PaletteId) || DEFAULT_PALETTE);
    setIron((d.dataset.iron as IronId) || DEFAULT_IRON);
    if (window.matchMedia("(max-width: 700px)").matches) setOpen(false);
    setReady(true);
  }, []);

  // Apply: <html> attributes, saved choice, shareable URL, favicon and browser theme colour.
  useEffect(() => {
    if (!ready) return;
    const d = document.documentElement;
    d.dataset.palette = palette;
    d.dataset.iron = iron;
    try {
      localStorage.setItem("ix-palette", palette);
      localStorage.setItem("ix-iron", iron);
    } catch {}
    const url = new URL(window.location.href);
    url.searchParams.set("palette", palette);
    url.searchParams.set("iron", iron);
    window.history.replaceState(null, "", url);

    const p = PALETTES.find((x) => x.id === palette)!;
    document.querySelectorAll<HTMLLinkElement>('link[rel="icon"][type="image/svg+xml"]').forEach((l) => (l.href = `/brand/${palette}-${iron}.svg`));
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", p.dark);
  }, [ready, palette, iron]);

  // Smoothly cross-fade colours when someone picks a new option.
  const animate = () => {
    const d = document.documentElement;
    d.classList.add("theme-anim");
    window.setTimeout(() => d.classList.remove("theme-anim"), 650);
  };
  const pickPalette = (id: PaletteId) => { if (id !== palette) { animate(); setPalette(id); } };
  const pickIron = (id: IronId) => { if (id !== iron) setIron(id); };

  const current = PALETTES.find((x) => x.id === palette)!;

  return (
    <aside className={`brand-sw${open ? " is-open" : ""}`} aria-label="Brand preview">
      <button
        className="bsw-toggle"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Hide brand preview" : "Show brand preview"}
        title={open ? "Hide" : "Brand preview"}
      >
        <span className="bsw-dot" style={{ background: `linear-gradient(135deg, ${current.main} 0 55%, ${current.accent} 55% 100%)` }} />
      </button>

      {open ? (
        <>
          <div className="bsw-text">
            <small>Palette</small>
            <b>{current.name}</b>
          </div>

          <div className="bsw-row" role="radiogroup" aria-label="Colour palette">
            {PALETTES.map((p) => (
              <button
                key={p.id}
                role="radio"
                aria-checked={palette === p.id}
                aria-label={p.name}
                title={p.name}
                className="bsw-swatch"
                onClick={() => pickPalette(p.id)}
                style={{ background: `linear-gradient(135deg, ${p.main} 0 55%, ${p.accent} 55% 100%)` }}
              />
            ))}
          </div>

          <span className="bsw-sep" aria-hidden="true" />

          <div className="bsw-irons" role="radiogroup" aria-label="Iron">
            {IRONS.map((i) => (
              <button key={i.id} role="radio" aria-checked={iron === i.id} className="bsw-iron" onClick={() => pickIron(i.id)} title={i.name}>
                <span className="bsw-iron-art" style={{ background: current.main }}>
                  <IronIcon variant={i.id} body="#fff" sole={current.accent} />
                </span>
                {i.id === "new" ? "New" : "Original"}
              </button>
            ))}
          </div>
        </>
      ) : null}
    </aside>
  );
}
