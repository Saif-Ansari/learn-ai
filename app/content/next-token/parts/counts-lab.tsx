import { useId, useState } from "react";
import { Bars } from "~/components/bars";
import { Choice } from "~/components/choice";
import { Loading } from "~/components/loading";
import { Playground } from "~/components/playground";
import { useBook } from "./book";
import { guesses, toTokens } from "./ngrams";

const examples = ["i have no", "my dear", "there was", "the door", "the build failed"];
const sizes = [2, 3, 4].map((n) => ({ value: n, name: `${n - 1} ${n === 2 ? "word" : "words"}` }));

/** Looks up what came after the last words, in the whole book. */
export function CountsLab() {
  const { data, failed } = useBook();
  const [text, setText] = useState("i have no");
  const [n, setN] = useState(4);
  const id = useId();
  const words = toTokens(text);
  const context = words.slice(1 - n);
  const found = data && words.length >= n - 1 ? guesses(data.counts(n), words, n) : [];
  const total = found.reduce((sum, g) => sum + g.count, 0);

  return (
    <Playground title="What came next in the book?" source="Counted in your browser, in 11 Sherlock Holmes stories: 108,963 words and punctuation marks.">
      <label htmlFor={id} className="mb-2 block font-semibold">Write the start of a sentence</label>
      <input id={id} value={text} maxLength={80} onChange={(e) => setText(e.target.value)} className="w-full rounded-xl border-2 border-quiet bg-raised px-4 py-3 text-lg" />
      <div className="mt-2 mb-4 flex flex-wrap gap-2">
        {examples.map((e) => (
          <button key={e} type="button" onClick={() => setText(e)} className="min-h-11 cursor-pointer rounded-lg bg-raised px-3.5 font-semibold ring-2 ring-line ring-inset">{e}</button>
        ))}
      </div>
      <Choice label="Look at the last" options={sizes} value={n} onChange={setN} />
      <div className="mt-5" aria-live="polite">
        {!data ? (
          <Loading failed={failed} />
        ) : words.length < n - 1 ? (
          <p className="text-lg">Write at least {n - 1} words.</p>
        ) : total === 0 ? (
          <p className="text-lg">
            “{context.join(" ")}” is <strong>not in the book</strong>. A model that only counts has no answer at all. Try looking at fewer words.
          </p>
        ) : (
          <>
            <p className="mb-3 text-lg">
              “{context.join(" ")}” is in the book <strong>{total.toLocaleString("en-US")}</strong> {total === 1 ? "time" : "times"}. Next came:
            </p>
            <Bars items={found.slice(0, 8).map((g) => ({ name: g.token, show: `${g.count} × ${(g.chance * 100).toFixed(0)}%`, size: g.chance / found[0]!.chance }))} />
            {found.length > 8 && <p className="mt-3 text-quiet">And {found.length - 8} other tokens.</p>}
          </>
        )}
      </div>
    </Playground>
  );
}
