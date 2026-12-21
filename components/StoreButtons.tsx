import { Icon } from "./Icon";
import { site } from "@/lib/site";

/** App Store and Google Play badges. They read "Coming soon" until the store links are set in lib/site.ts. */
export function StoreButtons({ className = "stores" }: { className?: string }) {
  return (
    <div className={className}>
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
  );
}
