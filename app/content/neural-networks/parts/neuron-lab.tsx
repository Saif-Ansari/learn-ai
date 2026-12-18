import { useState } from "react";
import { Playground } from "~/components/playground";
import { Slider } from "~/components/slider";

const changes = [
  { name: "Fix a typo", lines: 0.2, pay: 0, tests: 0, second: false },
  { name: "Small fix, with tests", lines: 0.5, pay: 0, tests: 1, second: false },
  { name: "New page, with tests", lines: 4, pay: 0, tests: 1, second: false },
  { name: "Payment text, with tests", lines: 0.5, pay: 1, tests: 1, second: false },
  { name: "New page, no tests", lines: 4, pay: 0, tests: 0, second: true },
  { name: "Large change, with tests", lines: 6, pay: 0, tests: 1, second: true },
  { name: "Payment fix, no tests", lines: 1, pay: 1, tests: 0, second: true },
  { name: "Payment feature, with tests", lines: 2, pay: 1, tests: 1, second: true },
];
const start = { lines: 1, pay: 1, tests: 1, bias: 0 };
const answer = { lines: 1, pay: 4, tests: -2, bias: -3 };

const signed = (n: number) => (n > 0 ? "+" : n < 0 ? "−" : "") + Math.abs(n).toFixed(1);

/** The reader does by hand what training does: find weights that fit the examples. */
export function NeuronLab() {
  const [w, setW] = useState(start);
  const results = changes.map((c) => ({ ...c, sum: c.lines * w.lines + c.pay * w.pay + c.tests * w.tests + w.bias }));
  const right = results.filter((r) => r.sum > 0 === r.second).length;
  const slider = (key: keyof typeof start, label: string) => (
    <Slider label={label} min={-5} max={5} step={0.5} value={w[key]} show={signed(w[key])} onChange={(n) => setW({ ...w, [key]: n })} />
  );

  return (
    <Playground title="Set the weights: does this change need a second reviewer?" source="Calculated in your browser. The eight changes are invented.">
      <div className="grid gap-x-8 sm:grid-cols-2">
        {slider("lines", "Weight: hundreds of lines")}
        {slider("pay", "Weight: touches payments")}
        {slider("tests", "Weight: has tests")}
        {slider("bias", "Bias")}
      </div>
      <p className="mt-2 text-lg font-semibold" aria-live="polite">
        {right} of 8 right{right === 8 && ". One neuron can do this."}
      </p>
      <ul className="mt-3 space-y-1.5">
        {results.map(({ name, lines, pay, tests, sum, second }) => {
          const ok = sum > 0 === second;
          return (
            <li key={name} className="flex items-center justify-between gap-3 rounded-xl bg-raised px-4 py-2.5 leading-snug">
              <span>
                <span className="font-semibold">{name}</span>
                <span className="block text-base text-quiet">inputs {lines}, {pay}, {tests}. Should be: {second ? "yes" : "no"}</span>
              </span>
              <span className={`shrink-0 rounded-md px-2.5 py-1 text-right font-semibold tabular-nums ${ok ? "" : "bg-written text-on-written"}`}>
                {signed(sum)} {sum > 0 ? "yes" : "no"}
                <span className="block text-[15px] font-normal">{ok ? "right" : "wrong"}</span>
              </span>
            </li>
          );
        })}
      </ul>
      <div className="mt-5 flex flex-wrap gap-2">
        <button type="button" className="button-line" onClick={() => setW(answer)}>Show one answer</button>
        <button type="button" className="button-line" onClick={() => setW(start)}>Start again</button>
      </div>
    </Playground>
  );
}
