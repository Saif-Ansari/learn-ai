import { useMemo, useState } from "react";
import { Bars } from "~/components/bars";
import { Choice } from "~/components/choice";
import { Loading } from "~/components/loading";
import { Playground } from "~/components/playground";
import { useDigits } from "~/digits/data";
import { moveRight, run, type Layer } from "~/digits/network";

const precision = [
  { value: 0, name: "As trained" },
  { value: 8, name: "8 bits" },
  { value: 4, name: "4 bits" },
  { value: 3, name: "3 bits" },
  { value: 2, name: "2 bits" },
];
const moves = [
  { value: 0, name: "As written" },
  { value: 1, name: "1 pixel right" },
  { value: 2, name: "2 pixels right" },
];

/** Keeps only a few possible values for each weight, spread evenly around 0. */
function roundTo(layer: Layer, bits: number): Layer {
  if (bits === 0) return layer;
  const most = Math.max(...layer.weights.flat().map(Math.abs));
  const steps = 2 ** (bits - 1) - 1;
  return { ...layer, weights: layer.weights.map((row) => row.map((w) => (Math.round((w / most) * steps) / steps) * most)) };
}

/** Changes the weights of the real network and measures the result on all test digits. */
export function BreakLab() {
  const { data, failed } = useDigits();
  const [off, setOff] = useState<number[]>([]);
  const [bits, setBits] = useState(0);
  const [move, setMove] = useState(0);

  const right = useMemo(() => {
    if (!data) return null;
    const output = roundTo(data.network.output, bits);
    const network = {
      hidden: roundTo(data.network.hidden, bits),
      // A neuron is off when the next layer gives it a weight of 0.
      output: { ...output, weights: output.weights.map((row) => row.map((w, n) => (off.includes(n) ? 0 : w))) },
    };
    return data.digits.filter(({ pixels, label }) => run(network, moveRight(pixels, move)).answer === label).length;
  }, [data, off, bits, move]);

  return (
    <Playground title="Damage the network, and measure it" source="Runs in your browser, on all 1,797 test digits, every time you change something.">
      {data && right !== null ? (
        <>
          <div className="space-y-5">
            <div role="group" aria-label="Switch hidden neurons off">
              <p className="mb-1.5 font-semibold">Switch hidden neurons off</p>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
                {data.network.hidden.biases.map((_, n) => {
                  const isOff = off.includes(n);
                  return (
                    <button
                      key={n}
                      type="button"
                      aria-pressed={isOff}
                      aria-label={`Neuron ${n + 1} off`}
                      onClick={() => setOff(isOff ? off.filter((o) => o !== n) : [...off, n])}
                      className={`min-h-12 cursor-pointer rounded-lg font-semibold ${isOff ? "border-2 border-dashed border-quiet text-quiet line-through" : "bg-written text-on-written"}`}
                    >
                      {n + 1}
                    </button>
                  );
                })}
              </div>
            </div>
            <Choice label="Space for each weight" options={precision} value={bits} onChange={setBits} />
            <Choice label="Move every picture" options={moves} value={move} onChange={setMove} />
          </div>
          <div className="mt-6" aria-live="polite">
            <Bars
              items={[
                { name: "Now", show: `${right.toLocaleString("en-US")} right, ${((right / 1797) * 100).toFixed(1)}%`, size: right / 1797, strong: true },
                { name: "As trained", show: "1,709 right, 95.1%", size: 1709 / 1797 },
                { name: "Only guessing", show: "about 180 right, 10%", size: 0.1 },
              ]}
            />
          </div>
          <button type="button" className="button-line mt-5" onClick={() => { setOff([]); setBits(0); setMove(0); }}>
            Start again
          </button>
        </>
      ) : (
        <Loading failed={failed} />
      )}
    </Playground>
  );
}
