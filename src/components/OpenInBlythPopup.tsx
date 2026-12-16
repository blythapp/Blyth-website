"use client";

import { useState, useSyncExternalStore, type CSSProperties } from "react";

type Platform = "ios" | "android" | "unknown";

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

const wrap: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 12,
  padding: "12px 14px",
  margin: "0 0 16px",
  background: "#FFFFFF",
  border: "1px solid #DCD6C6",
  borderRadius: 12,
  boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
};

const icon: CSSProperties = {
  flex: "0 0 auto",
  width: 34,
  height: 34,
  borderRadius: 9,
  background: "#D98A3D",
  color: "#FFFFFF",
  fontWeight: 800,
  fontSize: 18,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontFamily: "Georgia, 'Times New Roman', serif",
};

const textWrap: CSSProperties = { flex: "1 1 auto", minWidth: 0, lineHeight: 1.3 };
const title: CSSProperties = { display: "block", fontWeight: 700, fontSize: 15, color: "#15181C" };
const sub: CSSProperties = { display: "block", fontSize: 12.5, color: "#767671" };
const openBtn: CSSProperties = {
  flex: "0 0 auto",
  padding: "9px 18px",
  borderRadius: 9,
  background: "#D98A3D",
  color: "#FFFFFF",
  fontWeight: 700,
  fontSize: 14,
  textDecoration: "none",
};
const closeBtn: CSSProperties = {
  flex: "0 0 auto",
  width: 28,
  height: 28,
  border: "none",
  background: "transparent",
  color: "#767671",
  fontSize: 20,
  lineHeight: 1,
  cursor: "pointer",
};

/**
 * A small "Open in Blyth" banner shown at the top of a shared link on mobile.
 * In normal mobile browsers the Open button deep-links straight into the app.
 * Snapchat's in-app browser blocks app launches, so there we show the one step
 * that works — its "Open in Browser" action — instead of a button that can't fire.
 */
export function OpenInBlythPopup({ iosApp, androidApp }: { iosApp: string; androidApp: string }) {
  const ua = useSyncExternalStore(subscribe, getUserAgent, () => "");
  const [dismissed, setDismissed] = useState(false);
  const platform = detectPlatform(ua);

  if (!ua || dismissed || platform === "unknown") return null;

  const inSnapchat = /Snapchat/i.test(ua);
  const appUrl = platform === "android" ? androidApp : iosApp;

  return (
    <div style={wrap} role="dialog" aria-label="Open in the Blyth app">
      <span style={icon} aria-hidden="true">B</span>
      <span style={textWrap}>
        <span style={title}>Open in Blyth</span>
        <span style={sub}>
          {inSnapchat ? "Tap ••• at the top, then “Open in Browser”." : "Get the full experience in the app."}
        </span>
      </span>
      {!inSnapchat && (
        <a style={openBtn} href={appUrl}>
          Open
        </a>
      )}
      <button type="button" style={closeBtn} aria-label="Dismiss" onClick={() => setDismissed(true)}>
        ×
      </button>
    </div>
  );
}
