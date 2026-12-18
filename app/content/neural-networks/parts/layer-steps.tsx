import { useState } from "react";
import { Bars } from "~/components/bars";
import { Loading } from "~/components/loading";
import { Playground } from "~/components/playground";
import { useDigits } from "~/digits/data";
import { run } from "~/digits/network";
import { DigitPicker, DigitPicture, WeightPicture } from "~/digits/pictures";

/** Every value between the pixels and the answer. */
export function LayerSteps() {
  const { data, failed } = useDigits();
  const [index, setIndex] = useState(0);
  const [neuron, setNeuron] = useState(11);
  const digit = data?.digits[index];
  if (!data || !digit) return <Playground title="Follow one digit through the network"><Loading failed={failed} /></Playground>;

  const { inside, scores, answer } = run(data.network, digit.pixels);
  const most = Math.max(...inside);
  const low = Math.min(...scores);
  const high = Math.max(...scores);

  return (
    <Playground title="Follow one digit through the network" source="Real values from the trained network, calculated in your browser.">
      <DigitPicker digits={data.digits} value={index} onChange={setIndex} />

      <h3 className="mt-6 mb-2 text-lg font-extrabold">1. Input: 64 pixels</h3>
      <DigitPicture pixels={digit.pixels} label={`A written ${digit.label}`} className="w-32" />

      <h3 className="mt-6 mb-2 text-lg font-extrabold">2. Hidden layer: 16 values</h3>
      <p className="mb-2">Choose a neuron to see its weights.</p>
      <div role="group" aria-label="Hidden neurons" className="grid grid-cols-4 gap-2 sm:grid-cols-8">
        {inside.map((value, n) => (
          <button
            key={n}
            type="button"
            aria-pressed={n === neuron}
            aria-label={`Neuron ${n + 1}, value ${value.toFixed(1)}`}
            onClick={() => setNeuron(n)}
            className="relative min-h-12 cursor-pointer overflow-hidden rounded-lg bg-raised font-semibold tabular-nums ring-2 ring-line ring-inset aria-pressed:ring-4 aria-pressed:ring-ink"
          >
            <span className="absolute inset-x-1 bottom-1 h-1.5 origin-left rounded bg-written" style={{ transform: `scaleX(${most ? value / most : 0})` }} />
            <span className="relative -top-1">{value.toFixed(1)}</span>
          </button>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-5 rounded-xl bg-raised p-4">
        <WeightPicture weights={data.network.hidden.weights[neuron] ?? []} label={`The 64 weights of neuron ${neuron + 1}`} className="w-32 ring-2 ring-line" />
        <p className="min-w-48 flex-1">
          <strong>Neuron {neuron + 1}</strong> gives {(inside[neuron] ?? 0).toFixed(1)} for this digit.{" "}
          {(inside[neuron] ?? 0) < 0.05 ? "Its sum was at or near 0, or ReLU made it 0, so it adds almost nothing." : "Ink on orange squares raised its sum. Ink on blue squares lowered it."}
        </p>
      </div>

      <h3 className="mt-6 mb-2 text-lg font-extrabold">3. Output: 10 scores</h3>
      <Bars items={scores.map((score, n) => ({ name: String(n), show: score.toFixed(1), size: (score - low) / (high - low), strong: n === answer }))} />
      <p className="mt-4 text-lg" aria-live="polite">
        The highest score is for <strong>{answer}</strong>. The writer meant {digit.label}.
      </p>
    </Playground>
  );
}
