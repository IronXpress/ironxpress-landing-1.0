"use client";

import { useRef, type CSSProperties } from "react";
import { IronMark } from "./Logo";
import { Icon, type IconName } from "./Icon";
import { useScrollProgress } from "./Effects";

const STEPS: { icon: IconName; title: string; text: string; tag: string }[] = [
  { icon: "calendar", title: "Book in 30 seconds", text: "Pick a pickup slot in the app or on WhatsApp. No minimum order.", tag: "Any time" },
  { icon: "scooter", title: "We pick up", text: "A rider collects your clothes at your door and tags every piece.", tag: "At your slot" },
  { icon: "steam", title: "We press", text: "Each piece is steam-pressed by hand at our nearest store, never a warehouse.", tag: "Same day" },
  { icon: "doorstep", title: "Back to you", text: "Folded, packed and delivered to your door, with live tracking the whole way.", tag: "By evening" },
];

export function HowItWorks() {
  const fill = useRef<HTMLDivElement>(null);
  const iron = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const ref = useScrollProgress<HTMLElement>((p) => {
    const q = Math.min(1, Math.max(0, (p - 0.1) / 0.6));
    if (fill.current) fill.current.style.width = `${q * 100}%`;
    if (iron.current) iron.current.style.left = `${q * 100}%`;
    list.current?.querySelectorAll(".step").forEach((el, n) => el.classList.toggle("on", q >= n / 3 - 0.02));
  }, "pass");

  return (
    <section className="section light" id="how" ref={ref}>
      <div className="wrap">
        <div className="how-head">
          <div data-reveal>
            <p className="kicker">How it works</p>
            <h2>
              Four steps.
              <br />
              You do one.
            </h2>
          </div>
          <p className="lede" data-reveal style={{ marginTop: 0 }}>
            Book once, then get on with your day. We handle the pickup, the pressing and the drop-off.
          </p>
        </div>
        <div className="track" aria-hidden="true">
          <div className="track-line" />
          <div className="track-fill" ref={fill} />
          <div className="track-iron" ref={iron}>
            <IronMark body="var(--navy)" wedge={null} />
          </div>
        </div>
        <div className="steps" ref={list}>
          {STEPS.map((s, n) => (
            <article className="step" key={s.title} data-reveal style={{ "--d": n } as CSSProperties}>
              <span className="ic"><Icon name={s.icon} size={26} /></span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <span className="t">{s.tag}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
