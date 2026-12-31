import { useState } from "react";
import { Playground } from "~/components/playground";

const ways = ["Point", "Paste", "Tell", "Leave out"] as const;
type Way = (typeof ways)[number];

const facts: { text: string; way: Way; why: string }[] = [
  {
    text: "The code of the filter buttons, in src/board/TaskFilters.tsx",
    way: "Point",
    why: "It is in a file the agent can read. Name the path. The agent then reads the current code, not your memory of it.",
  },
  {
    text: "The project uses React and TypeScript",
    way: "Leave out",
    why: "The agent sees this in the first file it opens. The sentence decides nothing.",
  },
  {
    text: "The error text in your browser console when the bug happens",
    way: "Paste",
    why: "It is on your screen only, and the agent cannot reach it. Give the exact text, not a description of it.",
  },
  {
    text: "Your team’s rule: when the address and the list disagree, the address is right",
    way: "Tell",
    why: "The code shows what happens, not which side is meant to be right. This rule is in no file the agent will read, so you say it.",
  },
  {
    text: "The value of the database password",
    way: "Leave out",
    why: "A secret does not go on the page. For this bug the agent probably does not need the database. If it did, you would name the variable and never give the value.",
  },
  {
    text: "Twenty lines about this request, from a log on a server that the agent cannot reach",
    way: "Paste",
    why: "The agent cannot open that server, so pointing does not work. Paste the twenty lines, and say that they are part of a longer log.",
  },
  {
    text: "You have seen the bug only since yesterday’s merge of the pagination branch",
    way: "Tell",
    why: "That you saw it only since the merge is your observation, and only you have it. The merge itself is in git, so the agent can read what changed.",
  },
  {
    text: "You find the filter code ugly",
    way: "Leave out",
    why: "It carries no requirement for this bug. It may even invite a cleanup that you did not ask for.",
  },
];

/** The reader chooses how each fact should reach the agent. Every answer explains why. */
export function SortLab() {
  const [chosen, setChosen] = useState<Record<number, Way>>({});

  return (
    <Playground title="How should this fact reach the agent?" source="Runs in your browser. No model is called. The answers follow the rules of this lesson. In a real task, some of these are a judgment call.">
      <ol className="space-y-3">
        {facts.map(({ text, way, why }, i) => {
          const answer = chosen[i];
          return (
            <li key={text} className="space-y-3 rounded-xl bg-raised p-4 ring-2 ring-line ring-inset">
              <p className="text-lg leading-snug font-semibold">
                {i + 1}. {text}
              </p>
              <div role="group" aria-label={`Fact ${i + 1}`} className="flex flex-wrap gap-2">
                {ways.map((option) => (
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
                    <strong>{answer === way ? "Right." : `Not quite. The best answer is “${way}”.`}</strong> {why}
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
