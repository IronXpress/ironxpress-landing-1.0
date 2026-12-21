import { IronMark, LogoHorizontal } from "./Logo";
import { Icon } from "./Icon";
import { Magnetic } from "./Effects";
import { whatsappLink } from "@/lib/site";

export function Final() {
  return (
    <>
      <section className="section final">
        <div className="wrap">
          <h2 data-reveal>
            Crisp clothes.
            <br />
            <em>Zero effort.</em>
          </h2>
          <p className="lede" data-reveal>
            Your first pickup takes thirty seconds to book. We take care of everything after that.
          </p>
          <div className="hero-ctas" data-reveal>
            <Magnetic href="#book">
              Book your first pickup <Icon name="arrow" size={18} className="arrow" />
            </Magnetic>
            <Magnetic href={whatsappLink()} className="btn btn-ghost">
              <Icon name="whatsapp" size={20} /> Chat on WhatsApp
            </Magnetic>
          </div>
          <div className="speed" aria-hidden="true">
            <i className="streak" style={{ animationDelay: "0s", top: "38%" }} />
            <i className="streak" style={{ animationDelay: "0.9s", top: "62%" }} />
            <i className="streak" style={{ animationDelay: "1.7s", top: "50%" }} />
            <IronMark />
          </div>
        </div>
      </section>
      <footer className="foot">
        <div className="wrap">
          <div className="foot-in">
            <div>
              <LogoHorizontal />
              <p>Ironing pickup and delivery in Hyderabad. Crisp clothes, zero effort.</p>
            </div>
            <div>
              <h4>Explore</h4>
              <ul>
                <li><a href="#how">How it works</a></li>
                <li><a href="#tracking">Live tracking</a></li>
                <li><a href="#prices">Prices</a></li>
                <li><a href="#areas">Areas</a></li>
              </ul>
            </div>
            <div>
              <h4>Help</h4>
              <ul>
                <li><a href="#faq">FAQ</a></li>
                <li><a href={whatsappLink()}>WhatsApp</a></li>
                <li><a href="#app">Get the app</a></li>
              </ul>
            </div>
          </div>
          <div className="foot-bot">
            <span>© 2026 IronXpress</span>
            <span>Made in Hyderabad</span>
          </div>
        </div>
      </footer>
    </>
  );
}
