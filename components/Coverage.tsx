"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "./Icon";

const HOMES = [
  [22, 40], [30, 62], [41, 28], [47, 74], [58, 34], [63, 58], [70, 22], [76, 70], [36, 50], [54, 48], [66, 80], [28, 30],
];

export function Coverage() {
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const check = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const pin = new FormData(e.currentTarget).get("cov-pin")?.toString().trim() ?? "";
    if (!/^\d{6}$/.test(pin)) {
      setMsg({ ok: false, text: "That doesn't look like a pincode. Try 6 digits." });
    } else if (pin.startsWith("500")) {
      setMsg({ ok: true, text: `${pin} is in Hyderabad. Pick a slot in the app to confirm pickup.` });
    } else {
      setMsg({ ok: false, text: `We're not in ${pin} yet. We're starting in Hyderabad and growing from there.` });
    }
  };

  return (
    <section className="section cov" id="areas">
      <div className="wrap cov-in">
        <div>
          <p className="kicker" data-reveal>Where we are</p>
          <h2 data-reveal>Starting in Hyderabad.</h2>
          <p className="lede" data-reveal>
            Two IronXpress stores, each serving the homes around it, so your clothes never travel far. Check whether we
            reach your door.
          </p>
          <form className="pin" onSubmit={check} data-reveal>
            <label htmlFor="cov-pin" className="sr">Pincode</label>
            <input id="cov-pin" name="cov-pin" inputMode="numeric" maxLength={6} placeholder="Your pincode" autoComplete="postal-code" />
            <button className="btn btn-primary" type="submit">
              Check <Icon name="arrow" size={18} className="arrow" />
            </button>
          </form>
          <p className={`pin-msg${msg ? (msg.ok ? " ok" : " no") : ""}`} role="status">
            {msg?.text}
          </p>
        </div>
        <div className="radar" data-reveal aria-label="Two IronXpress stores in Hyderabad with homes around them" role="img">
          <div className="ring" />
          <div className="sweep" />
          {HOMES.map(([x, y]) => (
            <i key={`${x}-${y}`} className="home" style={{ left: `${x}%`, top: `${y}%` }} />
          ))}
          <span className="store" style={{ left: "38%", top: "40%" }}>
            <span>Store 1</span>
          </span>
          <span className="store" style={{ left: "62%", top: "64%" }}>
            <span>Store 2</span>
          </span>
        </div>
      </div>
    </section>
  );
}
