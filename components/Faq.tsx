"use client";

import { useState } from "react";
import { Icon } from "./Icon";

const QA = [
  ["What do you iron?", "Everyday clothes like shirts, trousers and kurtas, plus sarees, suits, lehengas, uniforms and bedsheets. We press; we don't wash or dry-clean."],
  ["How does pickup work?", "Choose a slot in the app or on WhatsApp. A rider comes to your door, counts and tags your clothes, and you get a confirmation with the piece count."],
  ["When do I get my clothes back?", "Usually the same day. Pick an evening slot when you book, or choose express when you need something sooner."],
  ["Is it safe for silk and delicate fabrics?", "Yes. Delicates are pressed with steam and low heat by our most experienced team, and you can add a note for any piece."],
  ["How do I pay?", "You pay in the app after your clothes are counted, so you only pay for what we actually pressed."],
  ["What if something isn't right?", "Tell us in the app within 24 hours and we'll pick it up and press it again."],
] as const;

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section light" id="faq">
      <div className="wrap faq-in">
        <div>
          <p className="kicker" data-reveal>Questions</p>
          <h2 data-reveal>Good questions.</h2>
          <p className="lede" data-reveal>
            The things people ask before their first pickup. Answers are drafts for this preview.
          </p>
        </div>
        <div>
          {QA.map(([q, a], n) => (
            <div className={`qa${open === n ? " open" : ""}`} key={q}>
              <button aria-expanded={open === n} aria-controls={`qa-${n}`} onClick={() => setOpen(open === n ? -1 : n)}>
                {q}
                <span className="pm"><Icon name="plus" size={18} /></span>
              </button>
              <div className="ans" id={`qa-${n}`} role="region">
                <div>
                  <p>{a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
