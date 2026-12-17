import { Children, isValidElement, type ReactNode } from "react";
import { setLanguage, useLanguage, type Language } from "~/progress";

const languages: { id: Language; name: string }[] = [
  { id: "ts", name: "TypeScript" },
  { id: "python", name: "Python" },
];

/** Takes three code blocks from MDX: TypeScript, Python and the output. A test runs both and checks the output. */
export function CodeTabs({ children }: { children: ReactNode }) {
  const [ts, python, output] = Children.toArray(children).filter(isValidElement);
  const language = useLanguage();

  return (
    <div className="code-tabs overflow-hidden rounded-[14px] border-2 border-line">
      <div role="group" aria-label="Language" className="flex gap-1 border-b-2 border-line p-1.5">
        {languages.map(({ id, name }) => (
          <button
            key={id}
            type="button"
            aria-pressed={language === id}
            onClick={() => setLanguage(id)}
            className="min-h-11 cursor-pointer rounded-lg px-4 text-[17px] font-semibold aria-pressed:bg-ink aria-pressed:text-page"
          >
            {name}
          </button>
        ))}
      </div>
      <div hidden={language !== "ts"}>{ts}</div>
      <div hidden={language !== "python"}>{python}</div>
      <p className="border-t-2 border-line px-5 pt-3 text-base font-semibold">Output</p>
      {output}
    </div>
  );
}
