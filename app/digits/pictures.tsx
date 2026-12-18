const square = (i: number) => ({ x: (i % 8) + 0.04, y: Math.floor(i / 8) + 0.04, width: 0.92, height: 0.92, rx: 0.1 });

/** The 64 pixels of a digit. Darker blue means more ink. */
export const DigitPicture = ({ pixels, label, className = "w-44" }: { pixels: number[]; label?: string; className?: string }) => (
  <svg viewBox="0 0 8 8" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} className={`shrink-0 rounded-lg bg-raised ${className}`}>
    {pixels.map((ink, i) => (
      <rect key={i} {...square(i)} className="fill-given" fillOpacity={ink} />
    ))}
  </svg>
);

/** 64 weights as a picture. Orange squares count for, blue squares count against. */
export function WeightPicture({ weights, label, className = "w-44" }: { weights: number[]; label: string; className?: string }) {
  const most = Math.max(...weights.map(Math.abs)) || 1;
  return (
    <svg viewBox="0 0 8 8" role="img" aria-label={label} className={`shrink-0 rounded-lg bg-raised ${className}`}>
      {weights.map((weight, i) => (
        <rect key={i} {...square(i)} className={weight > 0 ? "fill-written" : "fill-given"} fillOpacity={Math.abs(weight) / most} />
      ))}
    </svg>
  );
}

/** Choose one of the first ten test digits. */
export const DigitPicker = ({ digits, value, onChange }: { digits: { pixels: number[]; label: number }[]; value: number; onChange: (index: number) => void }) => (
  <div role="group" aria-label="Choose a digit" className="flex flex-wrap gap-2">
    {digits.slice(0, 10).map(({ pixels, label }, i) => (
      <button
        key={i}
        type="button"
        aria-label={`A written ${label}`}
        aria-pressed={i === value}
        onClick={() => onChange(i)}
        className="size-12 cursor-pointer rounded-lg bg-raised p-1 ring-2 ring-line ring-inset aria-pressed:ring-4 aria-pressed:ring-ink"
      >
        <DigitPicture pixels={pixels} className="w-full" />
      </button>
    ))}
  </div>
);
