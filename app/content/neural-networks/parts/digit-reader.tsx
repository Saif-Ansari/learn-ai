import { useState } from "react";
import { Bars } from "~/components/bars";
import { Choice } from "~/components/choice";
import { Loading } from "~/components/loading";
import { Playground } from "~/components/playground";
import { useDigits } from "~/digits/data";
import { moveRight, run } from "~/digits/network";
import { DigitPicker, DigitPicture } from "~/digits/pictures";

const changes = [
  { value: "none", name: "As written" },
  { value: "move", name: "One pixel right" },
  { value: "cover", name: "Cover the top" },
  { value: "swap", name: "Swap dark and light" },
  { value: "empty", name: "Empty picture" },
] as const;
type Change = (typeof changes)[number]["value"];

const apply: Record<Change, (pixels: number[]) => number[]> = {
  none: (p) => p,
  move: (p) => moveRight(p, 1),
  cover: (p) => p.map((ink, i) => (i < 32 ? 0 : ink)),
  swap: (p) => p.map((ink) => 1 - ink),
  empty: (p) => p.map(() => 0),
};

/** A real trained network reads a real written digit. */
export function DigitReader() {
  const { data, failed } = useDigits();
  const [index, setIndex] = useState(0);
  const [change, setChange] = useState<Change>("none");
  const digit = data?.digits[index];
  if (!data || !digit) return <Playground title="A network reads a digit"><Loading failed={failed} /></Playground>;

  const pixels = apply[change](digit.pixels);
  const { scores, answer } = run(data.network, pixels);
  const low = Math.min(...scores);
  const high = Math.max(...scores);

  return (
    <Playground title="A network reads a digit" source="Runs in your browser, with a network we trained on 3,823 other digits. A test digit was never used in training.">
      <DigitPicker digits={data.digits} value={index} onChange={setIndex} />
      <div className="mt-5">
        <Choice label="Change the picture" options={changes} value={change} onChange={setChange} />
      </div>
      <div className="mt-6 grid items-start gap-6 sm:grid-cols-[176px_1fr]">
        <div>
          <DigitPicture pixels={pixels} label={`A written ${digit.label}: ${changes.find((c) => c.value === change)?.name}`} />
          <p className="mt-3 text-lg" aria-live="polite">
            The network says <strong>{answer}</strong>. {change === "empty" ? "Nothing was written." : `The writer meant ${digit.label}.`}
          </p>
        </div>
        <Bars items={scores.map((score, n) => ({ name: String(n), show: score.toFixed(1), size: (score - low) / (high - low), strong: n === answer }))} />
      </div>
    </Playground>
  );
}
