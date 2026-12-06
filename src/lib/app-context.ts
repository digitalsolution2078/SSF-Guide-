/**
 * Is the site running as the installed app (Android TWA from Google Play, or
 * an installed PWA) rather than in a browser tab? Client-only.
 *
 * A TWA reports `android-app://<package>` as the referrer only on the first
 * page it opens, so the answer is remembered for the session.
 */
const KEY = "ssf_in_app";

export function isInstalledApp(): boolean {
  if (typeof window === "undefined") return false;
  try {
    if (sessionStorage.getItem(KEY) === "1") return true;
  } catch {
    // storage blocked — fall through to live checks
  }
  const inApp =
    document.referrer.startsWith("android-app://") ||
    window.matchMedia?.("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true;
  if (inApp) {
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      // ignore
    }
  }
  return inApp;
}
