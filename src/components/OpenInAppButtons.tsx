"use client";

import { useSyncExternalStore } from "react";

type Platform = "ios" | "android" | "unknown";

type Props = {
  iosApp: string;
  androidApp: string;
  iosStore: string;
  androidStore: string;
};

function subscribe() {
  return () => {};
}

function getUserAgent(): string {
  return typeof navigator !== "undefined" ? navigator.userAgent : "";
}

function detectPlatform(ua: string): Platform {
  if (/Android/i.test(ua)) return "android";
  const iPadOS = typeof navigator !== "undefined" && navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  if (/iPhone|iPad|iPod/i.test(ua) || iPadOS) return "ios";
  return "unknown";
}

// Snapchat's in-app browser is sandboxed: tapping a blyth:// deep link there does
// nothing, so we don't offer the dead button. The one action that works is
// Snapchat's own "Open in Browser", after which the link opens the app normally.
function isSnapchat(ua: string): boolean {
  return /Snapchat/i.test(ua);
}

export function OpenInAppButtons({ iosApp, androidApp, iosStore, androidStore }: Props) {
  const ua = useSyncExternalStore(subscribe, getUserAgent, () => "");
  const platform = detectPlatform(ua);

  if (!iosStore && !androidStore) {
    return <p className="open-in-app-hint">The Blyth app is coming soon.</p>;
  }

  if (platform === "unknown") {
    return (
      <div className="open-in-app-buttons">
        {iosStore && (
          <a className="btn btn-accent" href={iosStore}>
            Get it on the App Store
          </a>
        )}
        {androidStore && (
          <a className="btn btn-light" href={androidStore}>
            Get it on Google Play
          </a>
        )}
      </div>
    );
  }

  const appUrl = platform === "android" ? androidApp : iosApp;
  const storeUrl = platform === "android" ? androidStore : iosStore;

  if (isSnapchat(ua)) {
    return (
      <div className="open-in-app-buttons">
        <p className="open-in-app-hint">
          To open this in the Blyth app, tap the <strong>•••</strong> menu at the top and choose{" "}
          <strong>&ldquo;Open in Browser&rdquo;</strong>.
        </p>
        {storeUrl && (
          <a className="btn btn-light" href={storeUrl}>
            Don&rsquo;t have the app yet? Get it
          </a>
        )}
      </div>
    );
  }

  return (
    <div className="open-in-app-buttons">
      <a className="btn btn-accent" href={appUrl}>
        Open in the Blyth app
      </a>
      {storeUrl && (
        <a className="btn btn-light" href={storeUrl}>
          Get the app
        </a>
      )}
      <p className="open-in-app-hint">Just installed it? Come back and tap the link you were sent.</p>
    </div>
  );
}
