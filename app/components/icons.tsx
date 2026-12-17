const paths = {
  close: "M5 5l14 14M19 5L5 19",
  list: "M4 6h16M4 12h16M4 18h10",
  tick: "M4 13l5 5L20 6",
  down: "M5 9l7 7 7-7",
};

/** Always decorative: the button or text around it carries the meaning. */
export function Icon({ name, className = "size-6" }: { name: keyof typeof paths; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`shrink-0 fill-none stroke-current ${className}`}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
