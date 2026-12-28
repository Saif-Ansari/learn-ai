import { useState } from "react";
import { Choice } from "~/components/choice";
import { Loading } from "~/components/loading";
import { Playground } from "~/components/playground";
import { useBook } from "./book";
import { guesses, pick, toText } from "./ngrams";

const starts = ["it was a very", "i have no doubt", "the door"].map((s) => ({ value: s, name: s }));
const sizes = [2, 3, 4, 5].map((n) => ({ value: n, name: `${n - 1} ${n === 2 ? "word" : "words"}` }));
const modes = [
  { value: "chance", name: "Pick by chance" },
  { value: "top", name: "Always the likeliest" },
] as const;

type Props = { title: string; start?: { n: number; mode: "chance" | "top" }; choices?: ("n" | "mode")[] };

/** Writes with counted chances, one token at a time, and shows how much was copied from the book. */
export function Writer({ title, start = { n: 2, mode: "chance" }, choices = ["n", "mode"] }: Props) {
  const { data, failed } = useBook();
  const [first, setFirst] = useState("it was a very");
  const [n, setN] = useState(start.n);
  const [mode, setMode] = useState<"chance" | "top">(start.mode);
  const [written, setWritten] = useState<{ tokens: string[]; copied: number; stopped: boolean } | null>(null);

  function write() {
    if (!data) return;
    const tokens = first.split(" ");
    const given = tokens.length;
    let stopped = false;
    for (let i = 0; i < 40; i++) {
      // A start shorter than the context uses the words it has, so a two-word start still works with "4 words".
      const size = Math.min(n, tokens.length + 1);
      const options = guesses(data.counts(size), tokens, size);
      const next = mode === "top" ? options[0] : pick(options, Math.random());
      if (!next) {
        stopped = true;
        break;
      }
      tokens.push(next.token);
    }
    // The longest run of new tokens that appears, in this order, somewhere in the book.
    let copied = 0;
    for (let i = given; i < tokens.length; i++) {
      let j = i + copied;
      while (j < tokens.length && data.joined.includes(` ${tokens.slice(i, j + 1).join(" ")} `)) j++;
      copied = Math.max(copied, j - i);
    }
    setWritten({ tokens: tokens.slice(given), copied, stopped });
  }

  const change = (f: () => void) => {
    f();
    setWritten(null);
  };

  return (
    <Playground title={title} source="Counted and written in your browser, from 11 Sherlock Holmes stories. Every press writes something new when it picks by chance.">
      {!data ? (
        <Loading failed={failed} />
      ) : (
        <>
          <div className="space-y-4">
            <Choice label="Start with" options={starts} value={first} onChange={(v) => change(() => setFirst(v))} />
            {choices.includes("n") && <Choice label="Look at the last" options={sizes} value={n} onChange={(v) => change(() => setN(v))} />}
            {choices.includes("mode") && <Choice label="Choose the next token" options={modes} value={mode} onChange={(v) => change(() => setMode(v))} />}
          </div>
          <button type="button" className="button-main mt-5" onClick={write}>Write 40 tokens</button>
          <div className="mt-5 min-h-28" aria-live="polite">
            {written && (
              <>
                <p className="rounded-xl bg-raised p-4 text-lg leading-relaxed">
                  <span className="rounded bg-given px-1 text-on-given">{toText(first.split(" "))}</span> {toText(written.tokens)}
                  {written.stopped && <strong> [no answer]</strong>}
                </p>
                <p className="mt-3">
                  The longest part copied word for word from the book: <strong>{written.copied} of {written.tokens.length} tokens</strong>.
                  {written.stopped && " It stopped because these words were never in the book."}
                </p>
              </>
            )}
          </div>
        </>
      )}
    </Playground>
  );
}
