import { Bars } from "~/components/bars";
import { Playground } from "~/components/playground";

const steps = [
  { name: "Inputs", about: "0.5, 1, 0", style: "bg-given text-on-given" },
  { name: "Multiply each one by its weight", about: "0.5 × 1, 1 × 4, 0 × −2", style: "bg-raised" },
  { name: "Add them up, then add the bias", about: "0.5 + 4 + 0 − 3 = 1.5", style: "bg-raised" },
  { name: "Output", about: "1.5", style: "bg-written text-on-written" },
];

export const NeuronPicture = () => (
  <Playground title="Everything one neuron calculates">
    <ol className="space-y-1">
      {steps.map(({ name, about, style }, i) => (
        <li key={name}>
          {i > 0 && <span className="block py-0.5 text-center text-quiet" aria-hidden="true">↓</span>}
          <div className={`rounded-xl p-4 ${style}`}>
            <p className="font-semibold">{name}</p>
            <p className="text-lg font-extrabold tabular-nums">{about}</p>
          </div>
        </li>
      ))}
    </ol>
  </Playground>
);

const sizes = [
  { name: "No hidden layer", parameters: 650, percent: 94.8 },
  { name: "2 hidden neurons", parameters: 160, percent: 65.9 },
  { name: "4 hidden neurons", parameters: 310, percent: 82.5 },
  { name: "8 hidden neurons", parameters: 610, percent: 93.7 },
  { name: "16 hidden neurons", parameters: 1210, percent: 95.1 },
  { name: "32 hidden neurons", parameters: 2410, percent: 95.7 },
  { name: "64 hidden neurons", parameters: 4810, percent: 95.7 },
];

/** Measured by scripts/build-digits-data.ts --compare. */
export const SizeBars = () => (
  <Playground title="Right answers on digits by new writers" source="Our own results on 1,797 test digits. With hidden neurons, each number is the average of five training runs with different random starts.">
    <Bars items={sizes.map(({ name, parameters, percent }) => ({ name, note: `${parameters.toLocaleString("en-US")} parameters`, show: `${percent}%`, size: percent / 100, strong: name.startsWith("16") }))} />
  </Playground>
);
