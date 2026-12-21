"use client";

import { useState, type CSSProperties, type FormEvent } from "react";
import { Icon, type IconName } from "./Icon";
import { HeroPhone } from "./HeroPhone";
import { StoreButtons } from "./StoreButtons";
import { whatsappLink } from "@/lib/site";

const LINES = [["Crisp", "clothes."], ["Zero", "effort."]];
const SLOTS = ["Today, 6–8 pm", "Tomorrow, 8–10 am", "Tomorrow, 6–8 pm"];
const PERKS: [IconName, string][] = [
  ["doorstep", "Free Doorstep Pickup"],
  ["clock", "Same-Day Delivery"],
  ["steam", "Hand Steam-Pressed"],
  ["route", "Live Garment Tracking"],
  ["bolt", "3-Hour Express"],
  ["fold", "Neatly Folded"],
];

export function Hero() {
  const [slot, setSlot] = useState(0);
  const [msg, setMsg] = useState("");

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const pin = new FormData(e.currentTarget).get("pin")?.toString().trim() ?? "";
    if (!/^\d{6}$/.test(pin)) {
      setMsg("Enter your 6-digit pincode.");
      return;
    }
    setMsg(`Pickup requested for ${SLOTS[slot]} at ${pin}. Booking opens in the IronXpress app at launch.`);
  };

  let i = 0;
  return (
    <section className="hero" id="top">
      <div className="hero-grid" aria-hidden="true" />
      <div className="wrap hero-in">
        <div>
          <span className="pill">
            <i aria-hidden="true" /> Ironing only, done right · Hyderabad
          </span>
          <h1 aria-label="Crisp clothes. Zero effort.">
            {LINES.map((line, li) => (
              <span className="line" key={li} aria-hidden="true">
                {line.map((w) => {
                  const k = i++;
                  return (
                    <span key={w} className="word" style={{ "--i": k } as CSSProperties}>
                      {w.replace(".", "")}
                      {w.endsWith(".") ? <span className="dot">.</span> : null}
                      {"\u00a0"}
                    </span>
                  );
                })}
              </span>
            ))}
          </h1>
          <p className="lede">
            We pick up your clothes, steam-press every piece by hand and bring them back folded, the same day.
            Watch it all happen live in the app.
          </p>
          <div className="hero-ctas">
            <a href="#book" className="btn btn-primary">
              Book a pickup <Icon name="arrow" size={18} className="arrow" />
            </a>
            <a href={whatsappLink()} className="btn btn-ghost">
              <Icon name="whatsapp" size={20} /> Chat on WhatsApp
            </a>
          </div>
          <div className="hero-facts">
            <span><Icon name="doorstep" size={18} /> Free doorstep pickup</span>
            <span><Icon name="clock" size={18} /> Back the same day</span>
            <span><Icon name="route" size={18} /> Live tracking</span>
          </div>
        </div>

        <div className="stage">
          <div className="stage-glow" aria-hidden="true" />
          <div className="chip-float chip-a" aria-hidden="true">
            <span className="ic"><Icon name="scooter" size={20} /></span>
            <span>Rider on the way<small>Arriving in 12 min</small></span>
          </div>
          <div className="chip-float chip-b" aria-hidden="true">
            <span className="ic"><Icon name="check" size={20} /></span>
            <span>14 pieces pressed<small>Out for delivery</small></span>
          </div>
          <HeroPhone />
          <StoreButtons className="stores hero-stores" />
        </div>
      </div>

      <div className="wrap">
        <form className="book" id="book" onSubmit={submit} aria-label="Book a pickup">
          <div className="book-f">
            <label htmlFor="pin">Your pincode</label>
            <input id="pin" name="pin" inputMode="numeric" maxLength={6} placeholder="e.g. 500034" autoComplete="postal-code" />
          </div>
          <div className="book-f book-slots">
            <span className="lbl" id="slot-label">Pickup slot</span>
            <div className="slots" role="group" aria-labelledby="slot-label">
              {SLOTS.map((s, n) => (
                <button type="button" key={s} className="slot" aria-pressed={slot === n} onClick={() => setSlot(n)}>
                  {s}
                </button>
              ))}
            </div>
          </div>
          <button className="btn btn-primary" type="submit">
            Schedule pickup <Icon name="arrow" size={18} className="arrow" />
          </button>
          <p className="book-msg" role="status">{msg}</p>
        </form>
      </div>

      <div className="marquee" role="region" aria-label="Why IronXpress">
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <div className="marquee-set" key={k} aria-hidden={k === 1 ? true : undefined}>
              {PERKS.map(([icon, label]) => (
                <span className="marquee-item" key={label}>
                  <Icon name={icon} size={20} className="mi-ic" />
                  {label}
                  <svg className="mi-sep" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" fill="currentColor" />
                  </svg>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
