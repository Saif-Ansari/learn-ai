import { useState } from "react";

type Props = { given: string[]; written: string[] };

/** Shows the given tokens, then adds one written token for each press. */
export function StepTokens({ given, written }: Props) {
  const [shown, setShown] = useState(0);
  const finished = shown === written.length;
  const token = "rounded-lg px-3 py-1.5 font-semibold";

  return (
    <div className="space-y-5 rounded-2xl bg-playground p-5">
      <p className="flex min-h-10 flex-wrap gap-2" aria-live="polite">
        {given.map((word, i) => (
          <span key={i} className={`${token} bg-given text-on-given`}>
            {word}
          </span>
        ))}
        {written.slice(0, shown).map((word, i) => (
          <span key={i} className={`${token} bg-written text-on-written`}>
            {word}
          </span>
        ))}
      </p>
      <p className="text-base text-quiet">Simplified example</p>
      <button
        type="button"
        className="min-h-11 rounded-lg bg-ink px-5 font-semibold text-page"
        onClick={() => setShown(finished ? 0 : shown + 1)}
      >
        {finished ? "Start again" : "Add the next token"}
      </button>
    </div>
  );
}
