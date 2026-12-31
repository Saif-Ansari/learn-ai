import { useState } from "react";
import { Playground } from "~/components/playground";
import { Prompt } from "~/components/prompt";

type Option = { part: string; right?: boolean; why: string };

const cases: { story: string; prompt: string; options: Option[] }[] = [
  {
    story: "You want this built now, not discussed.",
    prompt:
      "The task card could show the assignee’s avatar, so people see who owns a task. The Avatar component is in src/ui/Avatar.tsx.",
    options: [
      { part: "Mode", right: true, why: "“Could show” reads as an idea. The agent may build it, give an opinion, or ask. “Implement this.” removes the doubt." },
      { part: "Goal", why: "It gives the result and the reason: people see who owns a task." },
      { part: "Context", why: "The prompt names the component to reuse. That is the context this change needs." },
    ],
  },
  {
    story: "You will check the result on a phone that is 360 px wide.",
    prompt: "Implement this. Make the board work on phones, because half of our visits come from phones. Change files under src/board only.",
    options: [
      { part: "Mode", why: "“Implement this.” is the mode." },
      { part: "Done", right: true, why: "“Work on phones” has no test. Add what you will look at: no sideways scroll at 360 px, and the three columns become one." },
      { part: "Constraints", why: "“Change files under src/board only” is a fence." },
    ],
  },
  {
    story: "You know that the backend team adds a priority field next week. It is not in the API yet.",
    prompt:
      "Implement this. Show each task’s priority on its card, so people see what is urgent. Change files under src/board only. It is finished when a card shows High, Medium or Low, and npm test passes.",
    options: [
      { part: "Goal", why: "It says the result and the reason: people see what is urgent." },
      { part: "Done", why: "A card that shows High, Medium or Low is something you can see, and npm test is a command." },
      { part: "Context", right: true, why: "The agent cannot know that the field is not in the API yet. It may invent the field, or work out a priority in the browser. Only you can say it." },
    ],
  },
  {
    story: "Your team does not add a library without talking about it first.",
    prompt:
      "Implement this. Add a date picker to the due date field in the task form, because typed dates cause mistakes. It is finished when choosing a date fills the field as YYYY-MM-DD and npm test passes.",
    options: [
      { part: "Goal", why: "It gives the result and the reason: typed dates cause mistakes." },
      { part: "Constraints", right: true, why: "Nothing fences the dependencies. Installing a date picker library is a common way to build this. Add: “Do not add a library. If you think one is needed, stop and ask.”" },
      { part: "Done", why: "The date format and the test command are both things you can check." },
    ],
  },
  {
    story: "You are worried that this file has become hard to change.",
    prompt: "Do not change any code. Look at src/board/TaskList.tsx and tell me what you think. Five lines at most.",
    options: [
      { part: "Goal", right: true, why: "Think about what? Speed, naming, tests and structure are all fair readings. Say the question: “Is this file hard to change, and what makes it so?”" },
      { part: "Mode", why: "“Do not change any code” is the mode: only discuss." },
      { part: "Output", why: "“Five lines at most” says what should come back." },
    ],
  },
  {
    story: "You will paste the answer into a ticket for your team.",
    prompt:
      "Do not change any code. Find out why GET /tasks takes about 2 seconds with 5,000 tasks. I suspect the query in src/api/tasks.ts, but I have not checked.",
    options: [
      { part: "Mode", why: "“Do not change any code” is the mode." },
      { part: "Constraints", why: "There is no constraint, and none is needed. Nothing may change." },
      { part: "Output", right: true, why: "You need something for a ticket, and the prompt does not say so. Ask for the cause, the file and line that show it, and what was not checked, in ten lines." },
    ],
  },
];

/** Six prompts, each with one part missing. The reader picks the part. Every answer explains why. */
export function MissingPartLab() {
  const [chosen, setChosen] = useState<Record<number, number>>({});

  return (
    <Playground
      title="Which part is missing?"
      source="Runs in your browser. No model is called. Each prompt was written so that one of the three parts shown is needed and missing."
    >
      <ol className="space-y-3">
        {cases.map(({ story, prompt, options }, i) => {
          const answer = chosen[i] === undefined ? undefined : options[chosen[i]];
          return (
            <li key={prompt} className="space-y-3 rounded-xl bg-raised p-4 ring-2 ring-line ring-inset">
              <p className="text-lg leading-snug font-semibold">
                {i + 1}. {story}
              </p>
              <Prompt>{prompt}</Prompt>
              <div role="group" aria-label={`Prompt ${i + 1}: the missing part`} className="flex flex-wrap gap-2">
                {options.map((option, o) => (
                  <button
                    key={option.part}
                    type="button"
                    aria-pressed={chosen[i] === o}
                    onClick={() => setChosen((now) => ({ ...now, [i]: o }))}
                    className="min-h-11 cursor-pointer rounded-lg bg-playground px-3.5 font-semibold ring-2 ring-line ring-inset aria-pressed:bg-ink aria-pressed:text-page aria-pressed:ring-ink"
                  >
                    {option.part}
                  </button>
                ))}
              </div>
              <div aria-live="polite">
                {answer && (
                  <p>
                    <strong>{answer.right ? "Right." : "Not quite."}</strong> {answer.why}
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
