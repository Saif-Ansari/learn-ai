import { useId, useMemo, useState } from "react";
import { Playground } from "~/components/playground";
import { score, toWords, train } from "./filter";
import { useMessages } from "./messages";
import { LoadError } from "./result-bars";

const examples = [
  { name: "A prize", text: "Free prize! Call now to claim your cash" },
  { name: "Lunch", text: "Are you free for lunch on Friday?" },
  { name: "Changed spelling", text: "Fr33 pr1ze, c1aim n0w" },
  { name: "A parcel scam", text: "Your parcel is held. Pay the fee at the link" },
];

/** Shows how much each word of a message counts, so the decision is not a mystery. */
export function WordWeights() {
  const { messages, failed } = useMessages();
  const [text, setText] = useState(examples[0]?.text ?? "");
  const id = useId();
  const model = useMemo(() => messages && train(messages.training), [messages]);
  const words = toWords(text);
  const total = model && score(model, words);

  return (
    <Playground
      title="Look inside the trained filter"
      source="Runs in your browser, after training on 4,159 real messages. What you type stays on your device."
    >
      {failed && <LoadError />}
      <label htmlFor={id} className="mb-2 block font-semibold">
        Write a message, or choose one
      </label>
      <textarea
        id={id}
        rows={2}
        maxLength={300}
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full rounded-xl border-2 border-quiet bg-raised px-4 py-3 text-lg"
      />
      <div className="mt-2 mb-5 flex flex-wrap gap-2">
        {examples.map((example) => (
          <button
            key={example.name}
            type="button"
            onClick={() => setText(example.text)}
            className="min-h-11 cursor-pointer rounded-lg bg-raised px-3.5 font-semibold ring-2 ring-line ring-inset"
          >
            {example.name}
          </button>
        ))}
      </div>
      {model && total !== null ? (
        <>
          <ul className="flex flex-wrap gap-2">
            <Weight word="start" weight={model.start} known />
            {words.map((word, i) => (
              <Weight key={i} word={word} weight={model.weights.get(word) ?? 0} known={model.weights.has(word)} />
            ))}
          </ul>
          <p className="mt-5 text-lg" aria-live="polite">
            Total: <strong className="tabular-nums">{signed(total)}</strong>. {total > 0 ? "Above 0, so it is blocked as spam." : "Not above 0, so it goes to the inbox."}
          </p>
        </>
      ) : (
        <p>Loading</p>
      )}
    </Playground>
  );
}

const signed = (n: number) => (n > 0 ? "+" : n < 0 ? "−" : "") + Math.abs(n).toFixed(1);

function Weight({ word, weight, known }: { word: string; weight: number; known: boolean }) {
  const style = !known ? "border-dashed border-quiet text-quiet" : weight > 0 ? "border-written bg-written text-on-written" : "border-line bg-raised";
  return (
    <li className={`rounded-lg border-2 px-2.5 py-1 text-center leading-tight ${style}`}>
      <span className="block font-semibold">{word}</span>
      <span className="text-[15px] tabular-nums">{known ? signed(weight) : "never seen"}</span>
    </li>
  );
}
