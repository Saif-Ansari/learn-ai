import type { Result } from "./filter";

/** Two bars: more of the first is better, less of the second is better. */
export function ResultBars({ result }: { result: Result | null }) {
  return (
    <div className="space-y-4" aria-live="polite">
      <Bar label="Spam caught" hint="more is better" part={result?.caught} total={result?.spam} color="bg-given" />
      <Bar label="Good messages blocked by mistake" hint="less is better" part={result?.blocked} total={result?.good} color="bg-written" />
    </div>
  );
}

type BarProps = { label: string; hint: string; part?: number; total?: number; color: string };

function Bar({ label, hint, part, total, color }: BarProps) {
  const percent = part !== undefined && total ? (part / total) * 100 : 0;
  return (
    <div>
      <p className="flex flex-wrap items-baseline justify-between gap-x-4">
        <span className="font-semibold">
          {label} <span className="font-normal text-quiet">({hint})</span>
        </span>
        <span className="font-semibold tabular-nums">{total ? `${part} of ${total}` : "Loading"}</span>
      </p>
      <div className="mt-1.5 h-4 overflow-hidden rounded-md bg-raised">
        <div className={`h-full rounded-md ${color} transition-[width] motion-reduce:transition-none`} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

export const LoadError = () => (
  <p className="mb-4 font-semibold">The messages could not be loaded. Check your connection and reload the page.</p>
);
