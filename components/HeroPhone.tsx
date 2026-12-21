import { IronMark } from "./Logo";
import { Icon, type IconName } from "./Icon";

const SERVICES: { icon: IconName; title: string; note: string; tone: "orange" | "blue"; badge?: string }[] = [
  { icon: "bolt", title: "Express", note: "Back in 3 hours", tone: "orange", badge: "FAST" },
  { icon: "sparkle", title: "Sarees & ethnic", note: "Pleats done right", tone: "blue" },
  { icon: "fold", title: "Bedsheets", note: "Single or double", tone: "blue" },
  { icon: "calendar", title: "Weekly plan", note: "Same order, every week", tone: "orange" },
];

/** A mock of the IronXpress app home screen, drawn in HTML so it stays sharp and on brand. */
export function HeroPhone() {
  return (
    <div className="hp" role="img" aria-label="The IronXpress app home screen: book a pickup and choose a service">
      <div className="hp-screen" aria-hidden="true">
        <div className="hp-island" />

        <div className="hp-head">
          <div className="hp-status">
            <b>9:41</b>
            <span className="hp-sys">
              <svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
              <svg viewBox="0 0 16 12"><path d="M8 11.5 5.6 9a3.4 3.4 0 0 1 4.8 0L8 11.5Zm-4.2-4.3L2.4 5.8a8 8 0 0 1 11.2 0l-1.4 1.4a6 6 0 0 0-8.4 0ZM.6 4 0 3.4a11.3 11.3 0 0 1 16 0l-.6.6-.8.8a10.2 10.2 0 0 0-14.4 0L.6 4Z" /></svg>
              <svg viewBox="0 0 27 12"><rect x="0.5" y="0.5" width="22" height="11" rx="3.5" fill="none" stroke="currentColor" opacity="0.5" /><rect x="2.5" y="2.5" width="15" height="7" rx="2" /><rect x="24" y="4" width="2" height="4" rx="1" opacity="0.5" /></svg>
            </span>
          </div>

          <div className="hp-loc">
            <div>
              <small><Icon name="pin" size={12} /> Deliver to</small>
              <b>Home · Banjara Hills <Icon name="chevron" size={14} /></b>
            </div>
            <span className="hp-wallet"><Icon name="wallet" size={14} /> ₹0</span>
          </div>

          <div className="hp-promo">
            <div>
              <b>Pickup today</b>
              <small>Slot 6–8 pm. Back crisp the same evening.</small>
              <span className="hp-cta">Book now <Icon name="arrow" size={12} /></span>
            </div>
            <IronMark className="hp-promo-iron" />
          </div>
        </div>

        <div className="hp-body">
          <div className="hp-label"><span>Services</span></div>

          <div className="hp-main">
            <b>Steam press</b>
            <small>From ₹15 a piece</small>
            <div className="hp-tags">
              <span>Daily wear</span>
              <span>Office</span>
              <span>Party wear</span>
            </div>
            <IronMark className="hp-main-iron" body="var(--navy)" />
          </div>

          <div className="hp-grid">
            {SERVICES.map((s) => (
              <div className="hp-card" key={s.title}>
                {s.badge ? <span className="hp-badge">{s.badge}</span> : null}
                <span className={`hp-ic ${s.tone}`}><Icon name={s.icon} size={16} /></span>
                <b>{s.title}</b>
                <small>{s.note}</small>
              </div>
            ))}
          </div>
        </div>

        <div className="hp-fade" />
        <nav className="hp-tabs">
          <span className="hp-tab on"><Icon name="doorstep" size={16} />Home</span>
          <span className="hp-tab"><b className="rs">₹</b>Prices</span>
          <span className="hp-fab"><Icon name="plus" size={18} /></span>
          <span className="hp-tab"><Icon name="receipt" size={16} />Orders</span>
          <span className="hp-tab"><Icon name="user" size={16} />Profile</span>
        </nav>
        <div className="hp-homebar" />
      </div>
    </div>
  );
}
