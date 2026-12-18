export type BarItem = { name: string; show: string; /** From 0 to 1. */ size: number; strong?: boolean; note?: string };

/** Horizontal bars with the number written next to each one, so color is never the only sign. */
export function Bars({ items }: { items: BarItem[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map(({ name, show, size, strong, note }) => (
        <li key={name}>
          <p className="flex justify-between gap-4 leading-snug font-semibold">
            <span>
              {name} {note && <span className="font-normal text-quiet">{note}</span>}
            </span>
            <span className="shrink-0 tabular-nums">{show}</span>
          </p>
          <div className="mt-1 h-3.5 overflow-hidden rounded-md bg-raised">
            <div
              className={`h-full rounded-md transition-[width] motion-reduce:transition-none ${strong ? "bg-written" : "bg-given"}`}
              style={{ width: `${Math.max(0, Math.min(1, size)) * 100}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
