"use client";

import { useEffect } from "react";

/**
 * Registers /sw.js for every visitor so the offline page works (needed for
 * the Android app). Push opt-in registers the same worker; registering twice
 * is a no-op. Registration never prompts the user for anything.
 */
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    const register = () => navigator.serviceWorker.register("/sw.js").catch(() => {});
    if (document.readyState === "complete") register();
    else {
      window.addEventListener("load", register, { once: true });
      return () => window.removeEventListener("load", register);
    }
  }, []);
  return null;
}
