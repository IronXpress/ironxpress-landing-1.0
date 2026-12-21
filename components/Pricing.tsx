"use client";

import { useState, type CSSProperties } from "react";
import { Magnetic } from "./Effects";
import { Icon } from "./Icon";

type Item = [name: string, note: string, price: number];
const PLANS: { id: string; label: string; blurb: string; items: Item[] }[] = [
  {
    id: "everyday",
    label: "Everyday press",
    blurb: "Picked up today, back by evening.",
    items: [
      ["Shirt or T-shirt", "Folded or on a hanger", 15],
      ["Trousers or jeans", "Sharp front crease", 15],
      ["Kurta", "Cotton or linen", 20],
      ["Salwar set", "Kurta, salwar, dupatta", 45],
      ["Bedsheet", "Single or double", 35],
      ["School uniform", "Shirt and trousers or skirt", 25],
    ],
  },
  {
    id: "express",
    label: "Express, 3 hours",
    blurb: "When you need it before tonight.",
    items: [
      ["Shirt or T-shirt", "Back in 3 hours", 25],
      ["Trousers or jeans", "Back in 3 hours", 25],
      ["Kurta", "Back in 3 hours", 30],
      ["Salwar set", "Back in 3 hours", 70],
      ["Blazer", "Back in 3 hours", 99],
      ["Saree", "Back in 3 hours", 99],
    ],
  },
  {
    id: "delicate",
    label: "Delicates",
    blurb: "Low heat, steam only, pressed by our most experienced hands.",
    items: [
      ["Silk saree", "Pleats set by hand", 120],
      ["Lehenga", "Skirt and dupatta", 249],
      ["Sherwani", "With churidar", 199],
      ["Suit, 2 piece", "Jacket and trousers", 129],
      ["Silk or linen shirt", "Steam only", 35],
      ["Dupatta", "Chiffon, georgette, silk", 45],
    ],
  },
];

export function Pricing() {
  const [tab, setTab] = useState(0);
  const plan = PLANS[tab];
  return (
    <section className="section light" id="prices">
      <div className="wrap">
        <p className="kicker" data-reveal>Prices</p>
        <h2 data-reveal>Pay per piece. Nothing else.</h2>
        <p className="lede" data-reveal>
          Free pickup and delivery on every order. No subscriptions, no minimums, no surprises at the door.
        </p>
        <div className="tabs" role="tablist" aria-label="Service">
          {PLANS.map((p, n) => (
            <button
              key={p.id}
              role="tab"
              id={`tab-${p.id}`}
              aria-selected={tab === n}
              aria-controls="price-panel"
              className="tab"
              onClick={() => setTab(n)}
            >
              {p.label}
            </button>
          ))}
        </div>
        <div className="prices" id="price-panel" role="tabpanel" aria-labelledby={`tab-${plan.id}`} key={plan.id}>
          {plan.items.map(([name, note, price], n) => (
            <div className="price" key={name} style={{ "--i": n } as CSSProperties}>
              <div>
                <b>{name}</b>
                <small>{note}</small>
              </div>
              <span className="amt">
                ₹{price}
                <sub>/piece</sub>
              </span>
            </div>
          ))}
        </div>
        <div className="price-foot">
          <p className="note">
            {plan.blurb} Sample prices for this preview; final prices will be set before launch.
          </p>
          <Magnetic href="#book" className="btn btn-dark">
            Book a pickup <Icon name="arrow" size={18} className="arrow" />
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
