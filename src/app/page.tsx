import HomePage from "@/components/site/HomePage";
import { shareQrCodeSvg } from "@/lib/qrCode";
import { isComingSoon } from "@/lib/siteStatus";
import ComingSoon from "@/components/ComingSoon";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://blythapp.com";

export default async function Home() {
  if (await isComingSoon()) return <ComingSoon />;

  // The QR is "scan to get Blyth on your phone", so it points at /open (opens
  // the app if installed, otherwise the right app store) — not the website root,
  // which just reloaded the site on the scanning phone.
  const qrSvg = await shareQrCodeSvg(new URL("/open", SITE_URL).toString());

  return <HomePage qrSvg={qrSvg} />;
}
