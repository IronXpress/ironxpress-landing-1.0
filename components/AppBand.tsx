import { Icon } from "./Icon";
import { Wordmark } from "./Logo";
import { site } from "@/lib/site";

const ORDER = [
  ["Shirts", 6],
  ["Trousers", 4],
  ["Kurtas", 3],
  ["Saree", 1],
] as const;

export function AppBand() {
  return (
    <section className="section app" id="app">
      <div className="wrap app-in">
        <div>
          <p className="kicker" style={{ color: "var(--deep)" }} data-reveal>The app</p>
          <h2 data-reveal>Your ironing, in your pocket.</h2>
          <p className="lede" data-reveal>
            Book a pickup in three taps, set your usual order once and reorder it every week. Pay in the app and
            track every piece.
          </p>
          <div className="stores" data-reveal>
            <a className="store-btn" href={site.appStoreUrl || "#app"}>
              <Icon name="apple" size={26} />
              <span>
                <small>{site.appStoreUrl ? "Download on the" : "Coming soon on the"}</small>App Store
              </span>
            </a>
            <a className="store-btn" href={site.playStoreUrl || "#app"}>
              <Icon name="play" size={24} />
              <span>
                <small>{site.playStoreUrl ? "Get it on" : "Coming soon on"}</small>Google Play
              </span>
            </a>
          </div>
        </div>
        <div className="phone" data-reveal role="img" aria-label="The IronXpress app: booking a pickup">
          <div className="phone-notch" />
          <div className="phone-screen">
            <div className="ui">
              <div className="ui-top">
                <Wordmark color="#0a1228" />
                <Icon name="bell" size={20} />
              </div>
              <h4>What are we pressing today?</h4>
              <div className="card">
                {ORDER.map(([name, n]) => (
                  <div className="row" key={name}>
                    <span>{name}</span>
                    <span className="qty">
                      <i>−</i>
                      {n}
                      <i>+</i>
                    </span>
                  </div>
                ))}
              </div>
              <div className="card">
                <div className="row">
                  <span>Pickup</span>
                  <b>Today, 6–8 pm</b>
                </div>
                <div className="row">
                  <span>Delivery</span>
                  <b>Tomorrow by 11 am</b>
                </div>
              </div>
              <div className="go">Schedule pickup · 14 pieces</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
