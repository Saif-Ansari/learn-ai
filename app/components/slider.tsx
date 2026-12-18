import { useId } from "react";

type Props = { label: string; value: number; show?: string; min: number; max: number; step?: number; onChange: (value: number) => void };

export function Slider({ label, value, show, min, max, step = 1, onChange }: Props) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="flex flex-wrap justify-between gap-x-4">
        <span className="font-semibold">{label}</span>
        <strong className="tabular-nums">{show ?? value}</strong>
      </label>
      <input id={id} type="range" className="slider" aria-valuetext={show} {...{ min, max, step, value }} onChange={(e) => onChange(e.target.valueAsNumber)} />
    </div>
  );
}
