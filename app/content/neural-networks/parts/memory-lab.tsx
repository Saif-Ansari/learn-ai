import { useState } from "react";
import { Choice } from "~/components/choice";
import { Playground } from "~/components/playground";

const models = [
  { value: 1210, name: "Our digit network" },
  { value: 124e6, name: "GPT-2 small: 124M" },
  { value: 7e9, name: "Mistral 7B" },
  { value: 70e9, name: "A 70B model" },
  { value: 175e9, name: "GPT-3: 175B" },
];
const sizes = [
  { value: 32, name: "32 bits" },
  { value: 16, name: "16 bits" },
  { value: 8, name: "8 bits" },
  { value: 4, name: "4 bits" },
];

const size = (bytes: number) => {
  const [amount, unit] = bytes >= 1e9 ? [bytes / 1e9, "GB"] : bytes >= 1e6 ? [bytes / 1e6, "MB"] : [bytes / 1e3, "KB"];
  return `${amount.toLocaleString("en-US", { maximumSignificantDigits: 3 })} ${unit}`;
};

/** Parameters times bytes: the first calculation to do before running a model. */
export function MemoryLab() {
  const [parameters, setParameters] = useState(7e9);
  const [bits, setBits] = useState(16);
  return (
    <Playground title="How much memory do the parameters need?" source="Parameters × bits ÷ 8, with 1 GB as 1,000,000,000 bytes. Model sizes are rounded, so 7B counts as 7,000,000,000. Running a model needs more than this.">
      <div className="space-y-4">
        <Choice label="Model" options={models} value={parameters} onChange={setParameters} />
        <Choice label="Space for each parameter" options={sizes} value={bits} onChange={setBits} />
      </div>
      <p className="mt-5 text-lg" aria-live="polite">
        {parameters.toLocaleString("en-US")} × {bits / 8} bytes = <strong className="block text-3xl font-extrabold">{size((parameters * bits) / 8)}</strong>
      </p>
    </Playground>
  );
}
