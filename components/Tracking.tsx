"use client";

import { useEffect, useState } from "react";
import { Icon, type IconName } from "./Icon";
import { Wordmark } from "./Logo";

const STATUS = ["Pickup booked", "Rider on the way", "Picked up · 14 pieces", "Pressing at the store", "Out for delivery", "Delivered"];
const ROUTE = "M60 330 C 120 300, 110 230, 170 210 S 250 170, 230 110 S 300 60, 330 70";

const FEATURES: { icon: IconName; title: string; text: string }[] = [
  { icon: "route", title: "See your rider on the map", text: "From the moment they leave the store to the knock on your door." },
  { icon: "bell", title: "Updates you can trust", text: "Picked up, pressed, out for delivery: you get a note at every step." },
  { icon: "fold", title: "Every piece counted", text: "Your items are tagged and counted at pickup, so nothing goes missing." },
];

export function Tracking() {
  const [step, setStep] = useState(1);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setStep((s) => (s + 1) % STATUS.length), 2200);
    return () => window.clearInterval(t);
  }, []);

  return (
    <section className="section track-sec" id="tracking">
      <div className="wrap track-in">
        <div>
          <p className="kicker" data-reveal>Live tracking</p>
          <h2 data-reveal>Watch your clothes come home.</h2>
          <p className="lede" data-reveal>
            No calling the shop. No guessing. The IronXpress app shows exactly where your clothes are, from your door
            to the press and back.
          </p>
          <ul className="feat">
            {FEATURES.map((f) => (
              <li key={f.title} data-reveal>
                <span className="ic"><Icon name={f.icon} /></span>
                <div>
                  <b>{f.title}</b>
                  <span>{f.text}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="phone" data-reveal aria-label="The IronXpress app showing a live delivery" role="img">
          <div className="phone-notch" />
          <div className="phone-screen">
            <svg className="map" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <rect width="400" height="400" style={{ fill: "color-mix(in srgb, var(--ocean) 12%, #fff)" }} />
              {[40, 110, 190, 270, 350].map((v) => (
                <g key={v}>
                  <line x1={v} y1="0" x2={v + 30} y2="400" stroke="#fff" strokeWidth="10" />
                  <line x1="0" y1={v} x2="400" y2={v - 25} stroke="#fff" strokeWidth="10" />
                </g>
              ))}
              <rect x="250" y="210" width="90" height="70" rx="12" style={{ fill: "color-mix(in srgb, var(--ocean) 22%, #fff)" }} />
              <path d={ROUTE} fill="none" style={{ stroke: "var(--ocean)" }} strokeWidth="7" strokeLinecap="round" strokeDasharray="2 14" />
              <circle cx="60" cy="330" r="12" style={{ fill: "var(--navy)" }} />
              <circle cx="330" cy="70" r="14" style={{ fill: "var(--orange)" }} />
              <circle cx="330" cy="70" r="26" style={{ fill: "var(--orange)" }} opacity="0.18" />
              <g>
                <circle r="16" fill="#fff" style={{ stroke: "var(--ocean)" }} strokeWidth="4" />
                <circle r="6" style={{ fill: "var(--ocean)" }} />
                <animateMotion dur="9s" repeatCount="indefinite" path={ROUTE} rotate="0" />
              </g>
            </svg>
            <div className="sheet">
              <div className="eta">
                <div>
                  <Wordmark className="sheet-logo" color="var(--deep)" />
                  <b>12 min</b>
                </div>
                <span>On time</span>
              </div>
              <ul className="status">
                {STATUS.map((s, n) => (
                  <li key={s} className={n < step ? "done" : n === step ? "now" : ""}>
                    <i />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
