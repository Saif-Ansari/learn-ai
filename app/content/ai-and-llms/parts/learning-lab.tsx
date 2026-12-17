import { useId, useMemo, useState } from "react";
import { Playground } from "~/components/playground";
import { measure, score, train } from "./filter";
import { useMessages } from "./messages";
import { LoadError, ResultBars } from "./result-bars";

const sizes = [10, 50, 100, 300, 1000, 4159];

/** Trains the filter again for each size, so the reader sees what more examples change. */
export function LearningLab() {
  const { messages, failed } = useMessages();
  const [step, setStep] = useState(0);
  const id = useId();
  const size = sizes[step] ?? 10;

  const results = useMemo(() => {
    if (!messages) return null;
    const examples = messages.training.slice(0, size);
    const model = train(examples);
    const isSpam = (words: string[]) => score(model, words) > 0;
    const own = measure(examples, isSpam);
    return { words: model.weights.size, ownRight: own.caught + own.good - own.blocked, onNew: measure(messages.test, isSpam) };
  }, [messages, size]);

  return (
    <Playground
      title="Train the filter"
      source="Runs in your browser. It really trains on messages from the SMS Spam Collection each time you move the slider."
    >
      {failed && <LoadError />}
      <label htmlFor={id} className="block">
        Learn from <strong className="tabular-nums">{size.toLocaleString("en-US")}</strong> labeled messages
      </label>
      <input
        id={id}
        type="range"
        min={0}
        max={sizes.length - 1}
        value={step}
        aria-valuetext={`${size} messages`}
        onChange={(e) => setStep(e.target.valueAsNumber)}
        className="slider"
      />
      <p className="mb-6 text-quiet">
        {results
          ? `It learned a weight for ${results.words.toLocaleString("en-US")} words. On the messages it learned from, it is right for ${results.ownRight.toLocaleString("en-US")} of ${size.toLocaleString("en-US")}.`
          : "Loading"}
      </p>
      <p className="mb-3 text-lg font-extrabold">On 1,000 messages it has never seen</p>
      <ResultBars result={results?.onNew ?? null} />
    </Playground>
  );
}
