/**
 * Light or dark theme. With nothing saved, the app follows the device setting.
 * A choice is saved only when it is different from the device setting.
 */
type Theme = "light" | "dark";

const KEY = "learn-ai:theme";

/** Runs in <head> before the page is drawn, so the wrong theme never flashes. */
export const themeScript = `try{var t=localStorage.getItem("${KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch{}`;

function apply(theme: string | null) {
  if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
  else delete document.documentElement.dataset.theme;
}

/** Switches to the opposite of what the reader sees now. */
export function toggleTheme() {
  const device: Theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  const current = document.documentElement.dataset.theme ?? device;
  const next: Theme = current === "dark" ? "light" : "dark";
  const choice = next === device ? null : next;

  apply(choice);
  try {
    if (choice) localStorage.setItem(KEY, choice);
    else localStorage.removeItem(KEY);
  } catch {
    // Storage is blocked: the theme still changes, but only until the page is closed.
  }
}

/** Keeps other open tabs in step. Returns a function that stops it. */
export function followOtherTabs() {
  const onStorage = (event: StorageEvent) => {
    if (event.key === KEY || event.key === null) apply(event.key === null ? null : event.newValue);
  };
  window.addEventListener("storage", onStorage);
  return () => window.removeEventListener("storage", onStorage);
}
