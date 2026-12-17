import type { ReactNode } from "react";

/** Where the facts in a topic were checked. Closed at first. */
export function Sources({ checked, children }: { checked: string; children: ReactNode }) {
  return (
    <details className="!mt-14 rounded-xl border-2 border-line px-5 py-3 [&_a]:font-semibold [&_a]:underline [&_a]:underline-offset-3 [&_li+li]:mt-2 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
      <summary className="cursor-pointer py-1 font-semibold">Sources, last checked {checked}</summary>
      {children}
    </details>
  );
}
