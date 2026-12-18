import { useState } from "react";
import { Playground } from "~/components/playground";

const steps = [
  { part: "Forward", text: "The input is x = 2. The first weight is a = 0.5, so the neuron calculates 2 × 0.5 = 1. ReLU keeps it: h = 1." },
  { part: "Forward", text: "The second weight is b = 3, so the output is 1 × 3 = 3." },
  { part: "Loss", text: "The target is 5. The loss is (3 − 5)² = 4." },
  { part: "Backward", text: "How does the loss change with the output? The error is 3 − 5 = −2, and the loss is that error squared. A squared error changes by about 2 × error for each unit the error grows, so the slope is 2 × (3 − 5) = −4. If the output grows by a little, the loss falls by 4 times as much." },
  { part: "Backward", text: "Weight b: the output is h × b, so b counts h times. Its slope is −4 × h = −4." },
  { part: "Backward", text: "The hidden value h: it counts b = 3 times in the output. Its slope is −4 × 3 = −12. This number was passed back through b." },
  { part: "Backward", text: "ReLU let h through, so the slope stays −12. If h had been 0, everything behind it would get 0." },
  { part: "Backward", text: "Weight a: h is x × a, so a counts x = 2 times. Its slope is −12 × 2 = −24." },
  { part: "Update", text: "Take one step with the learning rate 0.01. a becomes 0.5 + 0.01 × 24 = 0.74. b becomes 3 + 0.01 × 4 = 3.04." },
  { part: "Check", text: "Run it again: h = 2 × 0.74 = 1.48, output = 1.48 × 3.04 = 4.4992, loss = 0.25. It was 4." },
];

/** One forward pass and one backward pass, with real numbers, one step at a time. */
export function BackpropSteps() {
  const [shown, setShown] = useState(1);
  return (
    <Playground title="Backpropagation in a network with two weights" source="Every number can be checked with a calculator. The code below calculates the same.">
      <ol className="space-y-2" aria-live="polite">
        {steps.slice(0, shown).map(({ part, text }, i) => (
          <li key={i} className={`rounded-xl p-4 ${part === "Backward" ? "bg-written-soft" : "bg-raised"}`}>
            <p className="text-base font-semibold text-quiet">{i + 1}. {part}</p>
            <p>{text}</p>
          </li>
        ))}
      </ol>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className="button-main" disabled={shown === steps.length} onClick={() => setShown(shown + 1)}>
          {shown === steps.length ? "Done" : "Next step"}
        </button>
        <button type="button" className="button-line" onClick={() => setShown(steps.length)}>Show all</button>
        <button type="button" className="button-line" onClick={() => setShown(1)}>Start again</button>
      </div>
    </Playground>
  );
}
