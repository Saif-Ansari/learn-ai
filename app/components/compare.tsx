import type { ReactNode } from "react";
import { Prompt } from "./prompt";

/** Two prompts for the same job, side by side on a wide screen and stacked on a phone. */
export function Compare({ children }: { children: ReactNode }) {
  return (
    <div role="group" aria-label="A weak and an improved prompt" className="playground !my-8 grid gap-3 md:grid-cols-2">
      {children}
    </div>
  );
}

type SideProps = { prompt: string; why: string };

function Side({ label, prompt, children }: { label: string; prompt: string; children: ReactNode }) {
  return (
    <section className="space-y-3 rounded-xl bg-raised p-4 ring-2 ring-line ring-inset">
      <h3 className="text-lg font-extrabold">{label}</h3>
      <Prompt>{prompt}</Prompt>
      {children}
    </section>
  );
}

export function Weak({ prompt, why }: SideProps) {
  return (
    <Side label="Weak" prompt={prompt}>
      <p>
        <strong>Why it is risky:</strong> {why}
      </p>
    </Side>
  );
}

/** `limit` says where the better prompt still fails, so it is not shown as a guarantee. */
export function Improved({ prompt, why, limit }: SideProps & { limit?: string }) {
  return (
    <Side label="Improved" prompt={prompt}>
      <p>
        <strong>Why it works better:</strong> {why}
      </p>
      {limit && (
        <p>
          <strong>Where it still fails:</strong> {limit}
        </p>
      )}
    </Side>
  );
}
