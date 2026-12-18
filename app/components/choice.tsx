type Props<T> = { label: string; options: readonly { value: T; name: string }[]; value: T; onChange: (value: T) => void; disabled?: boolean };

/** A row of buttons where one is chosen. */
export function Choice<T extends string | number>({ label, options, value, onChange, disabled }: Props<T>) {
  return (
    <div role="group" aria-label={label}>
      <p className="mb-1.5 font-semibold">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            disabled={disabled}
            aria-pressed={option.value === value}
            onClick={() => onChange(option.value)}
            className="min-h-11 min-w-11 cursor-pointer rounded-lg bg-raised px-3.5 font-semibold ring-2 ring-line ring-inset disabled:cursor-default aria-pressed:bg-ink aria-pressed:text-page aria-pressed:ring-ink"
          >
            {option.name}
          </button>
        ))}
      </div>
    </div>
  );
}
