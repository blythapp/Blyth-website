import type { CSSProperties } from "react";
import { STORE_URLS } from "@/lib/appLinks";

const STORES = [
  { key: "ios", label: "Download on the App Store", href: STORE_URLS.ios, badge: "/email/app-store-badge.png" },
  { key: "android", label: "Get it on Google Play", href: STORE_URLS.android, badge: "/email/google-play-badge.png" },
];

const badgeStyle: CSSProperties = { height: 48, width: "auto", display: "block" };

export default function StoreLinks() {
  return (
    <>
      {STORES.map(({ key, label, href, badge }) =>
        href ? (
          <a key={key} className="bl-store-badge" href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={badge} alt={label} style={badgeStyle} />
          </a>
        ) : (
          <span key={key} className="bl-store-badge is-soon" aria-label={`${label}, coming soon`} style={{ display: "inline-flex", alignItems: "center", gap: 8, opacity: 0.55 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={badge} alt={label} style={badgeStyle} />
            <small>Soon</small>
          </span>
        ),
      )}
    </>
  );
}
