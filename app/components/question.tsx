import { useState } from "react";

export type Option = { text: string; right?: boolean; why: string };

/** A question where every answer explains itself. The reader can try again. */
export function Question({ number, question, options }: { number: number; question: string; options: Option[] }) {
  const [chosen, setChosen] = useState<number | null>(null);
  return (
    <section className="playground !my-6">
      <h2 className="mb-4 text-xl leading-snug font-extrabold">
        {number}. {question}
      </h2>
      <ul className="space-y-2">
        {options.map(({ text, right, why }, i) => {
          const isChosen = chosen === i;
          return (
            <li key={text} className={`rounded-xl bg-raised ring-2 ring-inset ${isChosen ? "ring-ink" : "ring-line"}`}>
              <button
                type="button"
                aria-expanded={isChosen}
                onClick={() => setChosen(isChosen ? null : i)}
                className="min-h-13 w-full cursor-pointer rounded-xl px-4 py-3 text-left text-lg leading-snug font-semibold"
              >
                {text}
              </button>
              {isChosen && (
                <p className="px-4 pb-4">
                  <strong>{right ? "Right." : "Not quite."}</strong> {why}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
