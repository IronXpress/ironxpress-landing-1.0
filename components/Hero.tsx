"use client";

import { useRef, useState, type CSSProperties, type FormEvent, type PointerEvent } from "react";
import { IronMark } from "./Logo";
import { Icon } from "./Icon";
import { Magnetic } from "./Effects";
import { Steam } from "./Steam";
import { whatsappLink } from "@/lib/site";

const LINES = [["Crisp", "clothes."], ["Zero", "effort."]];
const SLOTS = ["Today, 6–8 pm", "Tomorrow, 8–10 am", "Tomorrow, 6–8 pm"];
const GARMENTS = ["Shirts", "Trousers", "Kurtas", "Sarees", "Suits", "School uniforms", "Bedsheets", "Dupattas", "Blazers", "Lehengas"];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [slot, setSlot] = useState(0);
  const [msg, setMsg] = useState("");

  const move = (e: PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  };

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
    <section className="hero" id="top" ref={ref} onPointerMove={move}>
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
            <Magnetic href="#book">
              Book a pickup <Icon name="arrow" size={18} className="arrow" />
            </Magnetic>
            <Magnetic href={whatsappLink()} className="btn btn-ghost">
              <Icon name="whatsapp" size={20} /> Chat on WhatsApp
            </Magnetic>
          </div>
          <div className="hero-facts">
            <span><Icon name="doorstep" size={18} /> Free doorstep pickup</span>
            <span><Icon name="clock" size={18} /> Back the same day</span>
            <span><Icon name="route" size={18} /> Live tracking</span>
          </div>
        </div>

        <div className="stage">
          <div className="glow-floor" aria-hidden="true" />
          <div className="stage-iron">
            <div className="iron-float">
              <IronMark className="hero-iron" soleClassName="sole" title="The IronXpress iron" />
            </div>
          </div>
          <Steam className="steam" />
          <div className="chip-float chip-a" aria-hidden="true">
            <span className="ic"><Icon name="scooter" size={20} /></span>
            <span>Rider on the way<small>Arriving in 12 min</small></span>
          </div>
          <div className="chip-float chip-b" aria-hidden="true">
            <span className="ic"><Icon name="check" size={20} /></span>
            <span>14 pieces pressed<small>Out for delivery</small></span>
          </div>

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

      <div className="marquee" aria-label="What we iron">
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <span key={k} aria-hidden={k === 1 ? true : undefined}>
              {GARMENTS.map((g) => (
                <span key={g}>{g}</span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
