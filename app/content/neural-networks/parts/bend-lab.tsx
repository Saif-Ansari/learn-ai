import { useState } from "react";
import { Choice } from "~/components/choice";
import { Playground } from "~/components/playground";
import { Plot, type Point } from "~/components/plot";
import { Slider } from "~/components/slider";
import { relu } from "~/digits/network";

const requests = [
  ...[20, 40, 60].map((time) => ({ time, bad: true })),
  ...[150, 200, 250, 300].map((time) => ({ time, bad: false })),
  ...[600, 750, 900].map((time) => ({ time, bad: true })),
];
const modes = [
  { value: "relu", name: "With ReLU" },
  { value: "none", name: "Without" },
] as const;

/** Two neurons find values that are too low and too high. Without ReLU they cancel each other. */
export function BendLab() {
  const [low, setLow] = useState(0);
  const [high, setHigh] = useState(900);
  const [mode, setMode] = useState<"relu" | "none">("relu");
  const bend = mode === "relu" ? relu : (n: number) => n;
  const output = (time: number) => bend(low - time) + bend(time - high) - 20;
  const right = requests.filter((r) => output(r.time) > 0 === r.bad).length;
  // Keep the line inside the picture, as the dots are kept: without ReLU the output can be far below it.
  const inside = (n: number) => Math.max(-390, Math.min(390, n));
  const line: Point[] = Array.from({ length: 101 }, (_, i) => [i * 10, inside(output(i * 10))]);

  return (
    <Playground title="Find the responses that are too fast or too slow" source="Calculated in your browser. The response times are invented.">
      <Choice label="After each sum" options={modes} value={mode} onChange={setMode} />
      <div className="mt-4 grid gap-x-8 sm:grid-cols-2">
        <Slider label="Neuron 1: faster than" min={0} max={400} step={10} value={low} show={`${low} ms`} onChange={setLow} />
        <Slider label="Neuron 2: slower than" min={100} max={1000} step={10} value={high} show={`${high} ms`} onChange={setHigh} />
      </div>
      <div className="mt-3">
        <Plot
          label={`The output for every response time. ${right} of 10 responses are on the right side of zero.`}
          x={{ min: 0, max: 1000, name: "response time, ms" }}
          y={{ min: -400, max: 400, name: "Output. Above the line means: raise an alarm." }}
          lines={[{ points: line, kind: "quiet" }]}
          dots={requests.map(({ time, bad }) => ({ at: [time, inside(output(time))], kind: bad ? "orange" : "blue" }))}
        />
      </div>
      <p className="mt-3">Orange squares should be above the line. Blue circles should be below it.</p>
      <p className="mt-2 text-lg font-semibold" aria-live="polite">{right} of 10 right</p>
    </Playground>
  );
}
