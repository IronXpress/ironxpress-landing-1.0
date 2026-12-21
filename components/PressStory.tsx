"use client";

import { useMemo, useRef } from "react";
import { IronMark } from "./Logo";
import { useScrollProgress } from "./Effects";

const ROWS = 10;
const W = 1000;
const H = 740;

function wrinkled(seed: number) {
  // deterministic, so the server and the browser draw the same creases
  let s = seed * 9301 + 49297;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const paths: string[] = [];
  for (let r = 0; r < ROWS; r++) {
    const y = 70 + r * ((H - 140) / (ROWS - 1));
    let d = `M -20 ${y.toFixed(1)}`;
    let x = -20;
    while (x < W + 20) {
      const step = 70 + rnd() * 90;
      const amp = (rnd() - 0.5) * 56;
      d += ` Q ${(x + step / 2).toFixed(1)} ${(y + amp).toFixed(1)} ${(x + step).toFixed(1)} ${(y + (rnd() - 0.5) * 10).toFixed(1)}`;
      x += step;
    }
    paths.push(d);
  }
  return paths;
}

const STEPS = ["Picked up from your door", "Steam-pressed, piece by piece", "Folded and back the same day"];

export function PressStory() {
  const pct = useRef<HTMLSpanElement>(null);
  const iron = useRef<HTMLDivElement>(null);
  const cloth = useRef<HTMLDivElement>(null);
  const clipCrisp = useRef<SVGRectElement>(null);
  const clipWrinkle = useRef<SVGRectElement>(null);
  const steps = useRef<HTMLOListElement>(null);
  const creases = useMemo(() => wrinkled(7), []);

  const ref = useScrollProgress<HTMLElement>((raw) => {
    const p = Math.min(1, Math.max(0, (raw - 0.08) / 0.8));
    const c = cloth.current;
    if (!c) return;
    const cw = c.clientWidth;
    const iw = cw * 0.52;
    const nose = p * cw * 1.04;
    if (iron.current) iron.current.style.transform = `translateX(${nose - iw * 0.97}px)`;
    const bx = Math.min(W, (nose / cw) * W);
    clipCrisp.current?.setAttribute("width", String(Math.max(0, bx)));
    clipWrinkle.current?.setAttribute("x", String(bx));
    if (pct.current) pct.current.textContent = String(Math.round(p * 100));
    steps.current?.querySelectorAll("li").forEach((li, n) => li.classList.toggle("on", p >= n * 0.34 && raw > 0.02));
  });

  return (
    <section className="press" ref={ref} aria-label="How a shirt goes from wrinkled to crisp">
      <div className="press-pin">
        <div className="wrap press-in">
          <div>
            <p className="kicker">The IronXpress press</p>
            <h2>Scroll. Watch the wrinkles disappear.</h2>
            <p className="press-pct" aria-hidden="true">
              <span ref={pct}>0</span>
              <small>% crisp</small>
            </p>
            <ol className="press-steps" ref={steps}>
              {STEPS.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </div>
          <div className="cloth" ref={cloth}>
            <svg className="fabric" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <clipPath id="px-crisp">
                  <rect ref={clipCrisp} x="0" y="0" width="0" height={H} />
                </clipPath>
                <clipPath id="px-wrinkle">
                  <rect ref={clipWrinkle} x="0" y="0" width={W} height={H} />
                </clipPath>
                <linearGradient id="px-shade" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0" stopColor="#c9d8ea" />
                  <stop offset="1" stopColor="#e6eef8" />
                </linearGradient>
              </defs>
              <g clipPath="url(#px-wrinkle)">
                <rect width={W} height={H} fill="url(#px-shade)" />
                {creases.map((d, n) => (
                  <g key={n}>
                    <path d={d} fill="none" stroke="#a9bdd6" strokeWidth="14" strokeOpacity="0.35" strokeLinecap="round" />
                    <path d={d} fill="none" stroke="#ffffff" strokeWidth="3" strokeOpacity="0.9" strokeLinecap="round" />
                  </g>
                ))}
              </g>
              <g clipPath="url(#px-crisp)">
                <rect width={W} height={H} fill="#f7fbff" />
                {creases.map((_, n) => {
                  const y = 70 + n * ((H - 140) / (ROWS - 1));
                  return <line key={n} x1="0" x2={W} y1={y} y2={y} stroke="#dbe7f5" strokeWidth="2" />;
                })}
              </g>
            </svg>
            <div className="press-iron" ref={iron}>
              <IronMark body="var(--navy)" wedge="var(--navy)" />
            </div>
            <span className="label l">Crisp</span>
            <span className="label r">Wrinkled</span>
          </div>
        </div>
      </div>
    </section>
  );
}
