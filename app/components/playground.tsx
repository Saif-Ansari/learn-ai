import type { ReactNode } from "react";

type Props = {
  title: string;
  /** Always says where the result comes from. See docs/requirements.md. */
  source?: string;
  children: ReactNode;
};

/** The box around a picture or something to try. */
export function Playground({ title, source, children }: Props) {
  return (
    <figure className="playground">
      <figcaption className="mb-4 text-xl leading-snug font-extrabold">{title}</figcaption>
      {children}
      {source && <p className="mt-5 text-base text-quiet">{source}</p>}
    </figure>
  );
}
