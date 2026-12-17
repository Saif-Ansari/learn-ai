import { useId, useMemo, useState } from "react";
import { Playground } from "~/components/playground";
import { measure, score, train } from "./filter";
import { useMessages } from "./messages";
import { LoadError, ResultBars } from "./result-bars";

/** The same trained filter, with a different limit for calling a message spam. */
export function LimitLab() {
  const { messages, failed } = useMessages();
  const [limit, setLimit] = useState(0);
  const id = useId();
  const model = useMemo(() => messages && train(messages.training), [messages]);

  return (
    <Playground title="How sure must it be?" source="Runs in your browser, on the same 1,000 messages the filter has never seen.">
      {failed && <LoadError />}
      <label htmlFor={id} className="block">
        Block a message if its total is above <strong className="tabular-nums">{limit}</strong>
      </label>
      <input
        id={id}
        type="range"
        min={-5}
        max={15}
        value={limit}
        onChange={(e) => setLimit(e.target.valueAsNumber)}
        className="slider"
      />
      <div className="mt-4">
        <ResultBars result={messages && model && measure(messages.test, (words) => score(model, words) > limit)} />
      </div>
    </Playground>
  );
}
