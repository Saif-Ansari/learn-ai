import { useSyncExternalStore } from "react";

/**
 * The only file that reads or saves progress. It stays on this device.
 * If accounts are added later, only this file should need to change.
 */
export type Place = { lessonId: string; topicId: string };

const KEY = "learn-ai:last-place";

// Storage can be blocked, for example in a private window. The app must still work.
function read(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function savePlace(place: Place) {
  try {
    localStorage.setItem(KEY, JSON.stringify(place));
  } catch {
    // Nothing to do: the reader only loses "Continue".
  }
}

function parse(saved: string | null): Place | null {
  try {
    const value = JSON.parse(saved ?? "null");
    return typeof value?.lessonId === "string" && typeof value?.topicId === "string" ? value : null;
  } catch {
    return null;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

/** The last topic the reader opened. It is null at build time and on a first visit. */
export function useLastPlace(): Place | null {
  return parse(useSyncExternalStore(subscribe, read, () => null));
}
