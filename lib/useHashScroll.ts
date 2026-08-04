"use client";

import { useEffect } from "react";

/**
 * Scrolls to the section referenced by the URL hash (e.g. "/#experience")
 * once the gated page content has actually mounted.
 *
 * Why this is needed: sections like Experience/Skills/Projects don't exist
 * in the DOM until the visitor gate is passed. On a first-time visit — or
 * when navigating from another route (e.g. "/about" -> "/#experience") —
 * the browser's native hash scroll fires before those sections are mounted,
 * so it silently fails and the user is left at the top of the page.
 */
export function useHashScroll(ready: boolean) {
  useEffect(() => {
    if (!ready) return;
    const hash = window.location.hash;
    if (!hash) return;

    const scrollToHash = () => {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    // Small delay so the section has finished laying out / animating in
    // before we measure its position.
    const t = window.setTimeout(scrollToHash, 200);
    return () => window.clearTimeout(t);
  }, [ready]);
}
