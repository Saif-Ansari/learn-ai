import { useState } from "react";
import { Choice } from "~/components/choice";
import { Playground } from "~/components/playground";
import { Plot, type Point } from "~/components/plot";

/** Hundreds of tests, and how many minutes the build took. Invented, but small enough to check by hand. */
export const builds = [
  { tests: 1, minutes: 2.5 },
  { tests: 2, minutes: 3.5 },
  { tests: 3, minutes: 6.5 },
  { tests: 4, minutes: 7.5 },
  { tests: 5, minutes: 10.5 },
];
/** The average of the squared errors when we predict minutes = w × tests. */
export const lossAt = (w: number) => builds.reduce((sum, b) => sum + (w * b.tests - b.minutes) ** 2, 0) / builds.length;
/** How steep the loss is at w: if w grows a little, how fast does the loss grow? */
export const slopeAt = (w: number) => builds.reduce((sum, b) => sum + 2 * (w * b.tests - b.minutes) * b.tests, 0) / builds.length;

const rates = [
  { value: 0.01, name: "0.01" },
  { value: 0.05, name: "0.05" },
  { value: 0.1, name: "0.1" },
];
const curve: Point[] = Array.from({ length: 81 }, (_, i) => [i / 20, lossAt(i / 20)]);

/** Gradient descent with one weight, so the whole loss fits in one picture. */
export function SlopeLab() {
  const [rate, setRate] = useState(0.01);
  const [path, setPath] = useState([0]);
  const w = path.at(-1)!;
  const outside = w < -0.5 || w > 4.5;

  const step = (count: number) => {
    const next = [...path];
    for (let i = 0; i < count && Math.abs(next.at(-1)!) < 1e6; i++) {
      const now = next.at(-1)!;
      next.push(now - rate * slopeAt(now));
    }
    setPath(next);
  };

  return (
    <Playground title="Walk down the slope" source="Calculated in your browser. The five builds are invented.">
      <Choice label="Learning rate" options={rates} value={rate} onChange={(r) => { setRate(r); setPath([0]); }} />
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className="button-main" onClick={() => step(1)}>One step</button>
        <button type="button" className="button-line" onClick={() => step(10)}>10 steps</button>
        <button type="button" className="button-line" onClick={() => setPath([0])}>Start again</button>
      </div>
      <div className="mt-4">
        <Plot
          label={`The loss for every weight from 0 to 4. It is lowest near 2. After ${path.length - 1} steps the weight is ${w.toFixed(3)}.`}
          x={{ min: 0, max: 4, name: "weight w" }}
          y={{ min: 0, max: 50, name: "Loss (lower is better)" }}
          lines={[{ points: curve, kind: "quiet" }]}
          dots={path.filter((p) => p >= 0 && p <= 4).map((p, i, all) => ({ at: [p, Math.min(lossAt(p), 50)], kind: "blue", big: i === all.length - 1 }))}
        />
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4" aria-live="polite">
        {[
          ["Steps", String(path.length - 1)],
          ["Weight", outside ? (Math.abs(w) > 1e5 ? "far away" : w.toFixed(2)) : w.toFixed(3)],
          ["Slope here", Math.abs(w) > 1e5 ? "huge" : slopeAt(w).toFixed(2)],
          ["Loss", Math.abs(w) > 1e5 ? "huge" : lossAt(w).toFixed(2)],
        ].map(([name, value]) => (
          <div key={name} className="rounded-xl bg-raised p-3">
            <dt className="text-base text-quiet">{name}</dt>
            <dd className="text-xl font-extrabold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      {outside && <p className="mt-3 font-semibold">The weight left the picture. Each step jumped past the bottom, and further every time.</p>}
    </Playground>
  );
}
