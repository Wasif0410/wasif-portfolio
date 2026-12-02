"use client";

import { useSyncExternalStore } from "react";

// Phones and tablets: the primary pointer is a finger, with no hover.
const COARSE_QUERY = "(hover: none) and (pointer: coarse)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(COARSE_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function isCoarsePointer() {
  return typeof window !== "undefined" && window.matchMedia(COARSE_QUERY).matches;
}

// False on the server and during hydration, then the real answer, so the
// server HTML and the first browser render always match.
export function useCoarsePointer() {
  return useSyncExternalStore(subscribe, isCoarsePointer, () => false);
}
