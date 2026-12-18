import { useState } from "react";
import { Playground } from "~/components/playground";
import { chances } from "./gpt2";
import { GuessBars, show } from "./guess-bars";

/** A text to continue, and the correct next token when there is one. */
const rounds: { prompt: string; answer?: string }[] = [
  { prompt: "To undo the last commit, run git", answer: " reset" },
  { prompt: "Thank you very much for your" },
  { prompt: "for (let i = 0; i < items.length;" },
  { prompt: "The capital of Japan is", answer: " Tokyo" },
  { prompt: "2 + 2 =", answer: " 4" },
];

/**
 * The four likeliest tokens in a fixed mixed order, so the right one is not always first.
 * If the correct token is not among them, it replaces the fourth, so the reader can always pick it.
 */
const optionsFor = ({ prompt, answer }: (typeof rounds)[number], round: number) => {
  const list = chances[prompt] ?? [];
  const top = list.slice(0, 4);
  const right = list.find(([token]) => token === answer);
  if (right && !top.includes(right)) top[top.length - 1] = right;
  return top.map((_, i) => top[(i + round + 1) % top.length]!);
};

/** The reader guesses the next token, then sees what GPT-2 thinks. */
export function GuessGame() {
  const [round, setRound] = useState(0);
  const [guess, setGuess] = useState<string | null>(null);
  const { prompt } = rounds[round]!;
  const list = chances[prompt] ?? [];

  return (
    <Playground title={`Guess the next token: ${round + 1} of ${rounds.length}`} source="Real chances from GPT-2 small, calculated once by us. A dot (·) is a space at the start of a token.">
      <p className="rounded-xl bg-raised p-4 font-mono text-lg">
        {prompt}
        <span className="ml-1 inline-block w-8 rounded border-2 border-dashed border-quiet align-middle">&nbsp;</span>
      </p>
      <div role="group" aria-label="Your guess" className="mt-4 flex flex-wrap gap-2">
        {optionsFor(rounds[round]!, round).map(([token]) => (
          <button
            key={token}
            type="button"
            aria-pressed={guess === token}
            disabled={guess !== null}
            onClick={() => setGuess(token)}
            className="min-h-11 min-w-11 cursor-pointer rounded-lg bg-raised px-3.5 font-mono font-semibold ring-2 ring-line ring-inset disabled:cursor-default aria-pressed:bg-ink aria-pressed:text-page"
          >
            {show(token)}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {guess !== null && (
          <div className="mt-5">
            <p className="mb-3 text-lg">
              {guess === list[0]?.[0] ? "Same as GPT-2’s first choice." : `GPT-2 gave your token ${list.find((l) => l[0] === guess)?.[1]}%. Its first choice:`} <strong>{show(list[0]?.[0] ?? "")}</strong>, {list[0]?.[1]}%.
            </p>
            <GuessBars items={list.slice(0, 6)} highlight={guess} />
          </div>
        )}
      </div>
      {guess !== null && (
        <button
          type="button"
          className="button-main mt-5"
          onClick={() => {
            setGuess(null);
            setRound((round + 1) % rounds.length);
          }}
        >
          {round + 1 === rounds.length ? "Start again" : "Next sentence"}
        </button>
      )}
    </Playground>
  );
}
