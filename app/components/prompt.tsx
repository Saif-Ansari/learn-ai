import type { ReactNode } from "react";

/**
 * Text that a person gives to a model. Blue always means "what you give", and the label says it too.
 * `raised` is for use inside a playground, where the page color would not stand out.
 */
export function Prompt({ children, raised = false }: { children: ReactNode; raised?: boolean }) {
  return (
    <figure className={`rounded-xl py-3.5 pr-4 pl-5 shadow-[inset_4px_0_var(--color-given)] ${raised ? "bg-raised" : "bg-playground"}`}>
      <figcaption className="mb-1 text-base font-semibold text-quiet">You give</figcaption>
      <div className="text-lg leading-normal whitespace-pre-line">{children}</div>
    </figure>
  );
}
