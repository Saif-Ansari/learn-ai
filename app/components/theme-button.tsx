import { toggleTheme } from "../theme";

const icon = "size-6 fill-none stroke-current stroke-2";

/**
 * Both versions are in the HTML, and CSS shows the right one.
 * React does not need to know the theme, so the first render always matches.
 */
export function ThemeButton() {
  return (
    <button type="button" onClick={toggleTheme} className="-mr-2.5 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-lg">
      <span className="dark:hidden">
        <svg viewBox="0 0 24 24" className={icon} strokeLinejoin="round" aria-hidden="true">
          <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z" />
        </svg>
        <span className="sr-only">Switch to dark theme</span>
      </span>
      <span className="hidden dark:inline">
        <svg viewBox="0 0 24 24" className={icon} strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
        </svg>
        <span className="sr-only">Switch to light theme</span>
      </span>
    </button>
  );
}
