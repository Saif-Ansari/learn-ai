import { useState } from "react";
import { Playground } from "~/components/playground";

const facts: { text: string; onPage: boolean; why: string }[] = [
  {
    text: "The message you just typed",
    onPage: true,
    why: "Your message is added to the page as soon as you send it.",
  },
  {
    text: "Your team’s decision from the meeting: the “Open” filter must not change",
    onPage: false,
    why: "Nobody wrote it down where the agent reads. If it matters for this task, you have to say it.",
  },
  {
    text: "The code in TaskList.tsx, which the agent has not opened yet",
    onPage: false,
    why: "A file is on the page only after the agent reads it. Until then the model can guess what is in it, but it does not know.",
  },
  {
    text: "The line “Run tests with npm test” in the repository’s instruction file",
    onPage: true,
    why: "Coding agents such as Claude Code and Codex load the project’s instruction file when a session starts.",
  },
  {
    text: "The output of the test run that just finished",
    onPage: true,
    why: "The result of a command goes back to the model, so it can decide what to do next.",
  },
  {
    text: "What you explained to the agent in yesterday’s session",
    onPage: false,
    why: "A new session does not include earlier conversations. Some tools save short notes between sessions, but in this story the tool saved none.",
  },
  {
    text: "The tool’s own instructions, which you have never seen",
    onPage: true,
    why: "They are sent to the model with every request, even though the tool does not show them to you.",
  },
];

const answers = [
  { onPage: true, name: "On the page" },
  { onPage: false, name: "Not on the page" },
];

/** The reader sorts facts into what the model can and cannot see. Every answer explains why. */
export function PageLab() {
  const [chosen, setChosen] = useState<Record<number, boolean>>({});

  return (
    <Playground title="Is it on the page?" source="Runs in your browser. No model is called. The answers describe how coding agents commonly work, and tools differ in the details.">
      <ol className="space-y-3">
        {facts.map(({ text, onPage, why }, i) => {
          const answer = chosen[i];
          return (
            <li key={text} className="space-y-3 rounded-xl bg-raised p-4 ring-2 ring-line ring-inset">
              <p className="text-lg leading-snug font-semibold">
                {i + 1}. {text}
              </p>
              <div role="group" aria-label={`Fact ${i + 1}`} className="flex flex-wrap gap-2">
                {answers.map((option) => (
                  <button
                    key={option.name}
                    type="button"
                    aria-pressed={answer === option.onPage}
                    onClick={() => setChosen((now) => ({ ...now, [i]: option.onPage }))}
                    className="min-h-11 cursor-pointer rounded-lg bg-playground px-3.5 font-semibold ring-2 ring-line ring-inset aria-pressed:bg-ink aria-pressed:text-page aria-pressed:ring-ink"
                  >
                    {option.name}
                  </button>
                ))}
              </div>
              <div aria-live="polite">
                {answer !== undefined && (
                  <p>
                    <strong>{answer === onPage ? "Right." : "Not quite."}</strong> {why}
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
