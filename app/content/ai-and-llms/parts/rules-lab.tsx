import { useState } from "react";
import { Playground } from "~/components/playground";
import { measure } from "./filter";
import { useMessages } from "./messages";
import { LoadError, ResultBars } from "./result-bars";

const words = ["claim", "prize", "txt", "www", "win", "urgent", "free", "call", "stop"];

/** The reader writes a spam filter by choosing words, and sees how it does on real messages. */
export function RulesLab() {
  const { messages, failed } = useMessages();
  const [chosen, setChosen] = useState(["claim", "prize"]);
  const toggle = (word: string) =>
    setChosen(chosen.includes(word) ? chosen.filter((w) => w !== word) : [...chosen, word]);

  return (
    <Playground
      title="Your spam filter"
      source="Runs in your browser, on 1,000 real messages from the SMS Spam Collection. 122 of them are spam."
    >
      {failed && <LoadError />}
      <p className="mb-3" id="rules-label">
        Block a message if it contains any of these words:
      </p>
      <div role="group" aria-labelledby="rules-label" className="mb-6 flex flex-wrap gap-2">
        {words.map((word) => (
          <button
            key={word}
            type="button"
            aria-pressed={chosen.includes(word)}
            onClick={() => toggle(word)}
            className="min-h-11 cursor-pointer rounded-lg bg-raised px-4 font-semibold ring-2 ring-line ring-inset aria-pressed:bg-given aria-pressed:text-on-given aria-pressed:ring-given"
          >
            {word}
          </button>
        ))}
      </div>
      <ResultBars result={messages && measure(messages.test, (w) => chosen.some((word) => w.includes(word)))} />
    </Playground>
  );
}
