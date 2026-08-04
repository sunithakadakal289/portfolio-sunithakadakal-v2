"use client";

import { useLayoutEffect, useState } from "react";
import { VISITOR_KEY } from "@/components/WelcomeModal";

/**
 * Blocks rendering of the portfolio until the visitor has passed the
 * LoginGate popup. Persists for the browser session so it only appears once,
 * even when navigating between pages (e.g. "/" <-> "/about").
 */
export function useVisitorGate() {
  const [passed, setPassed] = useState(false);

  useLayoutEffect(() => {
    if (sessionStorage.getItem(VISITOR_KEY) !== null) {
      setPassed(true);
    }
  }, []);

  const pass = () => setPassed(true);

  return { passed, pass };
}
