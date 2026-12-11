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

// In-app browsers (Snapchat, Instagram, etc.) are sandboxed by the OS and can't
// launch other apps — neither custom schemes nor universal links work inside them.
// The only reliable path is for the user to reopen the page in their real browser.
function detectInApp(ua: string): string | null {
  if (/Snapchat/i.test(ua)) return "Snapchat";
  if (/Instagram/i.test(ua)) return "Instagram";
  if (/FBAN|FBAV|FB_IAB/i.test(ua)) return "Facebook";
  if (/Musical_ly|BytedanceWebview|TikTok/i.test(ua)) return "TikTok";
  if (/Line\//i.test(ua)) return "LINE";
  if (/Pinterest/i.test(ua)) return "Pinterest";
  return null;
}

export function OpenInAppButtons({ iosApp, androidApp, iosStore, androidStore }: Props) {
  const ua = useSyncExternalStore(subscribe, getUserAgent, () => "");
  const env = { platform: detectPlatform(ua), inApp: detectInApp(ua) };

  if (!iosStore && !androidStore) {
    return <p className="open-in-app-hint">The Blyth app is coming soon.</p>;
  }

  if (env.platform === "unknown") {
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

  const appUrl = env.platform === "android" ? androidApp : iosApp;
  const storeUrl = env.platform === "android" ? androidStore : iosStore;

  const openApp = (e: React.MouseEvent) => {
    e.preventDefault();
    // Inside an iOS in-app browser, custom schemes are blocked. "x-safari-https://"
    // kicks the page out to Safari, where the universal link opens the app.
    if (env.inApp && env.platform === "ios") {
      const httpsHref = window.location.href.replace(/^http:/, "https:");
      window.location.href = `x-safari-${httpsHref}`;
      return;
    }
    window.location.href = appUrl;
  };

  return (
    <div className="open-in-app-buttons">
      <a className="btn btn-accent" href={appUrl} onClick={openApp}>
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
