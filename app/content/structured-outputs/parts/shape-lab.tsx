import { useState } from "react";
import { Playground } from "~/components/playground";

const shapes = ["Short prose", "Fixed sections", "Table", "JSON with a schema"] as const;
type Shape = (typeof shapes)[number];

const requests: { text: string; shape: Shape; why: string }[] = [
  {
    text: "You ask for a review of a 300-line change. You will decide whether it can be merged.",
    shape: "Fixed sections",
    why: "You will scan it. A verdict line, then findings grouped by how serious they are, each with a file and a line. A person reads this, so JSON would only make it harder.",
  },
  {
    text: "You ask whether formatDate in lib/dates.ts handles time zones. You will read the answer once and move on.",
    shape: "Short prose",
    why: "One question, one reader, one reading. Ask for the answer first, in two or three sentences. Sections or a table would add weight to something small.",
  },
  {
    text: "A script runs the review on every change and stops the merge when a finding is blocking.",
    shape: "JSON with a schema",
    why: "A program is the reader. It needs the same fields every time, and a closed set of values for the severity. Your code still validates the answer and checks the facts.",
  },
  {
    text: "You ask for a comparison of three places to keep the board’s filters: the address, component state or a store. You care about four things for each.",
    shape: "Table",
    why: "Three options and the same four questions for each is a grid. A table lets you read across one option or down one question. Ask for a recommendation in a sentence below it.",
  },
  {
    text: "You ask why the board shows open tasks after a reload, although the address still says ?status=done. You want to understand the cause. You do not want a fix yet.",
    shape: "Short prose",
    why: "A cause is a chain: this happens, so that happens. Bullets, table cells and section titles cut the links of the chain. Ask for a short explanation in plain sentences.",
  },
  {
    text: "An agent will work alone for twenty minutes on a change. You will read its last message when you come back.",
    shape: "Fixed sections",
    why: "You want the same four parts every time: what changed, what was checked, what was not checked, and what needs your decision. Ask for this shape in the first prompt.",
  },
];

/** The reader picks the shape of the answer for each request. Every answer explains why. */
export function ShapeLab() {
  const [chosen, setChosen] = useState<Record<number, Shape>>({});

  return (
    <Playground
      title="Which shape should the answer have?"
      source="Runs in your browser. No model is called. The answers follow the rules of this lesson. In a real task, some of these are a judgment call."
    >
      <ol className="space-y-3">
        {requests.map(({ text, shape, why }, i) => {
          const answer = chosen[i];
          return (
            <li key={text} className="space-y-3 rounded-xl bg-raised p-4 ring-2 ring-line ring-inset">
              <p className="text-lg leading-snug font-semibold">
                {i + 1}. {text}
              </p>
              <div role="group" aria-label={`Request ${i + 1}`} className="flex flex-wrap gap-2">
                {shapes.map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={answer === option}
                    onClick={() => setChosen((now) => ({ ...now, [i]: option }))}
                    className="min-h-11 cursor-pointer rounded-lg bg-playground px-3.5 font-semibold ring-2 ring-line ring-inset aria-pressed:bg-ink aria-pressed:text-page aria-pressed:ring-ink"
                  >
                    {option}
                  </button>
                ))}
              </div>
              <div aria-live="polite">
                {answer !== undefined && (
                  <p>
                    <strong>{answer === shape ? "Right." : `Not quite. The best answer is “${shape}”.`}</strong> {why}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      {Object.keys(chosen).length > 0 && (
        <button type="button" className="button-line mt-5" onClick={() => setChosen({})}>
          Start again
        </button>
      )}
    </Playground>
  );
}
