import type { CSSProperties } from "react";
import { IronMark } from "./Logo";
import { Icon } from "./Icon";

export function Why() {
  return (
    <section className="section why" id="why">
      <div className="wrap">
        <p className="kicker" data-reveal>Why IronXpress</p>
        <h2 data-reveal>
          We only iron.
          <br />
          So we iron better.
        </h2>
        <div className="bento">
          <article className="tile t-a" data-reveal>
            <IronMark className="big-iron" />
            <h3>Specialists, not a laundromat</h3>
            <p>
              No washing machines, no dry-cleaning chemicals. Just steam, heat and skilled hands, so every collar sits
              right and every crease is sharp.
            </p>
          </article>
          <article className="tile t-b" data-reveal style={{ "--d": 1 } as CSSProperties}>
            <span className="huge" aria-hidden="true">1 day</span>
            <span className="ic"><Icon name="clock" size={28} /></span>
            <h3>Same day, by default</h3>
            <p>Picked up in the morning, back on your hanger by evening.</p>
          </article>
          <article className="tile t-c" data-reveal style={{ "--d": 2 } as CSSProperties}>
            <span className="ic"><Icon name="store" size={28} /></span>
            <h3>Pressed close to home</h3>
            <p>Your clothes go to a neighbourhood IronXpress store, never a far-away warehouse.</p>
          </article>
          <article className="tile t-d" data-reveal style={{ "--d": 3 } as CSSProperties}>
            <span className="ic"><Icon name="sparkle" size={28} /></span>
            <h3>Careful with the good stuff</h3>
            <p>Silk sarees, lehengas and suits get low heat, steam and extra time.</p>
          </article>
          <article className="tile t-e" data-reveal style={{ "--d": 4 } as CSSProperties}>
            <span className="ic"><Icon name="phone" size={28} /></span>
            <h3>All in one app</h3>
            <p>Book, track, pay and rebook your usual order in a couple of taps, on iPhone and Android.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
