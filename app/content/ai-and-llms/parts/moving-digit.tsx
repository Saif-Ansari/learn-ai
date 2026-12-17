import { useState } from "react";
import { Playground } from "~/components/playground";

const seven = [
  "............",
  "............",
  "..#######...",
  "..#######...",
  ".......##...",
  "......##....",
  "......##....",
  ".....##.....",
  ".....##.....",
  "....##......",
  "....##......",
  "............",
];
const start = seven.map((row) => [...row].map((c) => c === "#"));
const size = start.length;

/** Moves a drawn 7, to show that the same thing can have very different pixels. */
export function MovingDigit() {
  const [shift, setShift] = useState(0);
  const pixels = start.map((row) => row.map((_, x) => row[x - shift] ?? false));
  const dark = start.flat().filter(Boolean).length;
  const stillDark = start.flat().filter((on, i) => on && pixels.flat()[i]).length;

  return (
    <Playground title="Move the 7" source="Runs in your browser.">
      <div className="flex flex-wrap items-center gap-6">
        <svg viewBox={`0 0 ${size} ${size}`} className="w-52 shrink-0 rounded-lg bg-raised" role="img" aria-label={`A 7 made of pixels, moved ${shift} to the right`}>
          {pixels.flatMap((row, y) =>
            row.map((on, x) => {
              const was = start[y]?.[x];
              const style = on ? "fill-given" : was ? "fill-written-soft" : "fill-transparent";
              return <rect key={`${x}-${y}`} x={x + 0.05} y={y + 0.05} width={0.9} height={0.9} rx={0.12} className={style} />;
            }),
          )}
        </svg>
        <div className="min-w-52 flex-1 space-y-4">
          <p className="text-lg" aria-live="polite">
            {shift === 0
              ? `${dark} of the ${size * size} pixels are dark. You read it as a 7 at once.`
              : `Moved ${shift} to the right. Only ${stillDark} of the ${dark} dark pixels are still dark, but it is the same 7.`}
          </p>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="button-main" disabled={shift === 3} onClick={() => setShift(shift + 1)}>
              Move right
            </button>
            <button type="button" className="button-line" onClick={() => setShift(0)}>
              Start again
            </button>
          </div>
        </div>
      </div>
    </Playground>
  );
}
