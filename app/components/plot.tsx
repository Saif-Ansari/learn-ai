import type { ReactNode } from "react";

export type Point = [x: number, y: number];
type Props = {
  /** Says what the picture shows, for people who cannot see it. */
  label: string;
  x: { min: number; max: number; name: string };
  y: { min: number; max: number; name: string };
  lines: { points: Point[]; kind: "blue" | "orange" | "quiet" }[];
  dots?: { at: Point; kind: "blue" | "orange"; big?: boolean }[];
};

const width = 320;
const height = 180;
const strokes = { blue: "stroke-given", orange: "stroke-written [stroke-dasharray:7_4]", quiet: "stroke-quiet" };

/** A small line chart. Lines leave the picture when a value is too high, so a bad run looks bad. */
export function Plot({ label, x, y, lines, dots = [] }: Props) {
  const px = (n: number) => ((n - x.min) / (x.max - x.min)) * width;
  const py = (n: number) => height - ((n - y.min) / (y.max - y.min)) * height;
  return (
    <div>
      <p className="mb-1.5 text-base text-quiet">{y.name}</p>
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} className="block w-full rounded-lg bg-raised">
        {y.min < 0 && <line x1={0} x2={width} y1={py(0)} y2={py(0)} className="stroke-line" strokeWidth={1.5} />}
        {lines.map(({ points, kind }, i) => (
          <polyline key={i} points={points.map(([a, b]) => `${px(a)},${py(b)}`).join(" ")} fill="none" strokeWidth={3} strokeLinejoin="round" className={strokes[kind]} />
        ))}
        {dots.map(({ at: [a, b], kind, big }, i) =>
          kind === "blue" ? (
            <circle key={i} cx={px(a)} cy={py(b)} r={big ? 7 : 5} className="fill-given" />
          ) : (
            <rect key={i} x={px(a) - 5} y={py(b) - 5} width={10} height={10} className="fill-written stroke-ink" strokeWidth={1} />
          ),
        )}
      </svg>
      <p className="mt-1.5 flex justify-between text-base text-quiet tabular-nums">
        <span>{x.min.toLocaleString("en-US")}</span>
        <span>{x.name}</span>
        <span>{x.max.toLocaleString("en-US")}</span>
      </p>
    </div>
  );
}

/** Names the two lines. The dashes make them different without color. */
export const Key = ({ blue, orange }: { blue: ReactNode; orange: ReactNode }) => (
  <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
    {([["blue", blue], ["orange", orange]] as const).map(([kind, name]) => (
      <span key={kind} className="flex items-center gap-2">
        <svg width="28" height="8" aria-hidden="true">
          <line x1="0" x2="28" y1="4" y2="4" strokeWidth="4" className={strokes[kind]} />
        </svg>
        {name}
      </span>
    ))}
  </p>
);
