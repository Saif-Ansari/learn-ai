import { useMemo, useSyncExternalStore } from "react";

/**
 * The only file that reads or saves progress and reading choices. They stay on this device.
 * If accounts are added later, only this file should need to change.
 */
export type Progress = {
  /** The link of the last topic the reader opened. */
  last: string | null;
  /** The IDs of the lessons the reader marked as read. */
  read: string[];
};

export type Language = "ts" | "python";

const KEY = "learn-ai:progress";
const LANGUAGE_KEY = "learn-ai:language";
const listeners = new Set<() => void>();

// Storage can be blocked, for example in a private window. The app must still work.
function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function parse(saved: string | null): Progress {
  let value: Partial<Record<keyof Progress, unknown>> | null = null;
  try {
    value = JSON.parse(saved ?? "null");
  } catch {
    // Broken data counts as no data.
  }
  return {
    last: typeof value?.last === "string" ? value.last : null,
    read: Array.isArray(value?.read) ? value.read.filter((id) => typeof id === "string") : [],
  };
}

function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Nothing to do: the reader can go on, but the place is not saved.
  }
  for (const listener of listeners) listener();
}

const save = (change: (old: Progress) => Progress) => write(KEY, JSON.stringify(change(parse(read(KEY)))));

export const savePlace = (path: string) => save((old) => ({ ...old, last: path }));

/** Only the reader decides what is read, so a button uses this, never moving on. */
export const setRead = (lessonId: string, isRead: boolean) =>
  save((old) => {
    const others = old.read.filter((id) => id !== lessonId);
    return { ...old, read: isRead ? [...others, lessonId] : others };
  });

// "storage" tells us about other tabs only, so changes in this tab use the listeners.
function subscribe(onChange: () => void) {
  listeners.add(onChange);
  window.addEventListener("storage", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** The saved progress. It is empty at build time and on a first visit. */
export function useProgress(): Progress {
  const saved = useSyncExternalStore(subscribe, () => read(KEY), () => null);
  return useMemo(() => parse(saved), [saved]);
}

export const setLanguage = (language: Language) => write(LANGUAGE_KEY, language);

/** The language for code examples. */
export const useLanguage = (): Language =>
  useSyncExternalStore(subscribe, () => (read(LANGUAGE_KEY) === "python" ? "python" : "ts"), () => "ts");
