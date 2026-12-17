import type { Token } from "../curriculum";

const kinds: Record<Token["kind"], string> = {
  given: "bg-given text-on-given",
  written: "bg-written text-on-written",
  gone: "bg-gone text-on-gone",
  outline: "ring-2 ring-inset ring-given",
  empty: "w-[2.2em] outline-2 -outline-offset-2 outline-dashed outline-quiet",
};

/** A line of text shown as tokens. The font size comes from the parent. */
export function Tokens({ tokens }: { tokens: Token[] }) {
  return (
    <p className="flex flex-wrap gap-1 font-semibold leading-none">
      {tokens.map((token, i) => (
        <span key={i} className={`min-h-[1.48em] rounded-[0.2em] px-[0.4em] pt-[0.22em] pb-[0.26em] ${kinds[token.kind]}`}>
          {token.kind === "empty" ? <span className="sr-only">(next token)</span> : token.text}
        </span>
      ))}
    </p>
  );
}

/** Two tokens and an empty place for the next one. */
export function Logo({ onBlue = false }: { onBlue?: boolean }) {
  return (
    <svg width="62" height="18" viewBox="0 0 62 18" className={onBlue ? "" : "text-quiet"} aria-hidden="true">
      <rect width="24" height="18" rx="4" className={onBlue ? "fill-white" : "fill-given"} />
      <rect x="27" width="14" height="18" rx="4" fill="#ff9348" />
      <rect x="45" y="1" width="16" height="16" rx="3" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 3" />
    </svg>
  );
}
