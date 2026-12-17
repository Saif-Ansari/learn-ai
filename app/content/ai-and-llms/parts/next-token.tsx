import { useState } from "react";
import { Playground } from "~/components/playground";
import { Tokens } from "~/components/tokens";

const prompt = ["The", "build", "failed", "because", "the"];
const steps = [
  [["tests", 46], ["config", 23], ["server", 15]],
  [["timed", 38], ["failed", 27], ["were", 12]],
  [["out", 94], ["themselves", 1], ["the", 1]],
  [["again", 31], [".", 29], ["after", 18]],
] as const;

/** Adds one token at a time. Each one goes back in with the text. */
export function NextToken() {
  const [count, setCount] = useState(0);
  const written = steps.slice(0, count).map(([[word]]) => word);
  const options = steps[count];

  return (
    <Playground title="Write one token at a time" source="Simplified example. These numbers are not from a real model.">
      <div className="text-xl">
        <Tokens
          tokens={[
            ...prompt.map((text) => ({ text, kind: "given" as const })),
            ...written.map((text) => ({ text, kind: "written" as const })),
            ...(options ? [{ text: "", kind: "empty" as const }] : []),
          ]}
        />
      </div>
      <div aria-live="polite" className="my-5 min-h-36">
        {options ? (
          <>
            <p className="mb-2 font-semibold">Most likely next tokens</p>
            <ul className="space-y-1.5">
              {options.map(([word, chance], i) => (
                <li key={word} className="relative flex h-9 items-center justify-between overflow-hidden rounded-lg bg-raised px-3.5 font-semibold">
                  <span className={`absolute inset-y-0 left-0 ${i === 0 ? "bg-written" : "bg-written-soft"}`} style={{ width: `${chance * 0.8}%` }} />
                  <span className={`relative ${i === 0 ? "text-on-written" : ""}`}>{word}</span>
                  <span className="relative">{chance}%</span>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="text-lg">
            The model ran four times to write four tokens. Each time, it read everything before the empty place, including the tokens it had just written.
          </p>
        )}
      </div>
      <button type="button" className={options ? "button-main" : "button-line"} onClick={() => setCount(options ? count + 1 : 0)}>
        {options ? `Add “${options[0][0]}”` : "Start again"}
      </button>
    </Playground>
  );
}
