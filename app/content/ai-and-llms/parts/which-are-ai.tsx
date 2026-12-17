import { useState } from "react";
import { Icon } from "~/components/icons";
import { Playground } from "~/components/playground";

const products = [
  { name: "Deep Blue", about: "The computer that beat the world chess champion in 1997", how: "Searched about 200 million positions a second, and scored them with chess knowledge from its team." },
  { name: "A spam filter", about: "Moves unwanted messages out of your inbox", how: "Often learns from messages that people marked as spam." },
  { name: "ChatGPT", about: "Answers questions and writes text", how: "Uses a large language model, trained on a huge amount of text." },
];

/** The reader chooses first, then sees that the word covers all three. */
export function WhichAreAi() {
  const [chosen, setChosen] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const toggle = (name: string) =>
    setChosen(chosen.includes(name) ? chosen.filter((n) => n !== name) : [...chosen, name]);

  return (
    <Playground title="Which of these would you call AI?">
      <fieldset disabled={checked} aria-label="Products" className="space-y-2">
        {products.map(({ name, about, how }) => (
          <label
            key={name}
            className="flex min-h-15 cursor-pointer items-start gap-3.5 rounded-xl bg-raised px-4 py-3 ring-ink ring-inset has-checked:ring-2 has-focus-visible:outline-3 has-focus-visible:outline-given has-disabled:cursor-default"
          >
            <input type="checkbox" className="peer sr-only" checked={chosen.includes(name)} onChange={() => toggle(name)} />
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md border-2 border-quiet text-transparent peer-checked:border-ink peer-checked:bg-ink peer-checked:text-page">
              <Icon name="tick" className="size-4" />
            </span>
            <span>
              <span className="block text-lg font-semibold">{name}</span>
              <span className="block text-quiet">{about}</span>
              {checked && <span className="mt-1.5 block">{how}</span>}
            </span>
          </label>
        ))}
      </fieldset>
      <div aria-live="polite">
        {checked && (
          <p className="mt-4 text-lg">
            <strong>{chosen.length === products.length ? "Yes, people call all three AI." : "People call all three AI."}</strong>{" "}
            They work in three very different ways, so the word alone tells you very little.
          </p>
        )}
      </div>
      <button
        type="button"
        className={`mt-4 ${checked ? "button-line" : "button-main"}`}
        onClick={() => {
          if (checked) setChosen([]);
          setChecked(!checked);
        }}
      >
        {checked ? "Start again" : "Check"}
      </button>
    </Playground>
  );
}
