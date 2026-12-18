import { useState } from "react";
import { Loading } from "~/components/loading";
import { Playground } from "~/components/playground";
import { Plot, type Point } from "~/components/plot";
import { Slider } from "~/components/slider";
import { useDigits } from "~/digits/data";
import { run, toChances } from "~/digits/network";
import { DigitPicture } from "~/digits/pictures";

const curve: Point[] = Array.from({ length: 99 }, (_, i) => [i + 1, -Math.log((i + 1) / 100)]);

/** The loss for one answer: small when the right answer got a high chance, very large when it got almost none. */
export function LossCurve() {
  const [chance, setChance] = useState(50);
  const loss = -Math.log(chance / 100);
  return (
    <Playground title="The loss for one digit" source="Calculated in your browser: loss = −ln(chance of the right answer).">
      <Slider label="Chance the network gave to the right answer" min={1} max={99} value={chance} show={`${chance}%`} onChange={setChance} />
      <p className="mt-2 text-lg" aria-live="polite">
        Loss: <strong className="tabular-nums">{loss.toFixed(2)}</strong>
      </p>
      <div className="mt-3">
        <Plot
          label={`The loss falls from 4.6 at 1% to 0.01 at 99%. Now: ${loss.toFixed(2)} at ${chance}%.`}
          x={{ min: 0, max: 100, name: "chance of the right answer, %" }}
          y={{ min: 0, max: 4.7, name: "Loss" }}
          lines={[{ points: curve, kind: "quiet" }]}
          dots={[{ at: [chance, loss], kind: "blue", big: true }]}
        />
      </div>
    </Playground>
  );
}

/** The trained network of lesson 2, with its chances and the loss for real digits. */
export function RealLosses() {
  const { data, failed } = useDigits();
  if (!data) return <Playground title="Chances and loss of the trained network"><Loading failed={failed} /></Playground>;
  const rows = [0, 2, 5, 7, 19].map((i) => {
    const digit = data.digits[i]!;
    const { scores, answer } = run(data.network, digit.pixels);
    const chances = toChances(scores);
    return { i, digit, answer, chance: chances[digit.label]!, top: chances[answer]! };
  });
  return (
    <Playground title="Chances and loss of the trained network" source="Real test digits and the trained network from lesson 2, calculated in your browser.">
      <ul className="space-y-2">
        {rows.map(({ i, digit, answer, chance, top }) => (
          <li key={i} className="flex items-center gap-4 rounded-xl bg-raised p-3">
            <DigitPicture pixels={digit.pixels} label={`A written ${digit.label}`} className="w-14 ring-2 ring-line" />
            <p className="flex-1 leading-snug">
              Meant <strong>{digit.label}</strong>, the network says <strong>{answer}</strong>
              {answer === digit.label ? "" : ` with ${(top * 100).toFixed(0)}%`}.
              <span className="block text-quiet">Chance of the right answer: {(chance * 100).toFixed(chance < 0.01 ? 2 : 1)}%</span>
            </p>
            <p className="shrink-0 text-right font-semibold tabular-nums">
              loss
              <span className="block text-xl font-extrabold">{(-Math.log(chance)).toFixed(2)}</span>
            </p>
          </li>
        ))}
      </ul>
    </Playground>
  );
}
