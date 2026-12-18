import type { ReactNode } from "react";
import { Playground } from "~/components/playground";

const groups = [
  { name: "AI", about: "Any method, even rules written by people", style: "bg-raised" },
  { name: "Machine learning", about: "Learns from data", style: "bg-playground" },
  { name: "Deep learning", about: "Learns with neural networks that have many layers (explained in topic 4)", style: "bg-raised" },
  { name: "LLMs", about: "Deep learning models trained on huge amounts of text", style: "bg-given text-on-given" },
];

/** Four boxes, each one inside the box before it. */
export const AiGroups = () => (
  <Playground title="Each group is inside the one around it">
    <Group index={0} />
  </Playground>
);

function Group({ index }: { index: number }) {
  const group = groups[index];
  if (!group) return null;
  const isLast = index === groups.length - 1;
  return (
    <div className={`rounded-2xl border-2 p-3.5 sm:p-5 ${isLast ? "border-given" : "border-line"} ${group.style}`}>
      <p className="text-xl leading-tight font-extrabold">{group.name}</p>
      <p className={`mt-1 ${isLast ? "" : "mb-3.5 text-quiet"}`}>{group.about}</p>
      <Group index={index + 1} />
    </div>
  );
}

const Given = ({ children }: { children: ReactNode }) => (
  <span className="inline-block rounded-md bg-given px-2.5 py-1 leading-snug font-semibold text-on-given">{children}</span>
);
const Learned = ({ children }: { children: ReactNode }) => (
  <span className="inline-block rounded-md bg-written px-2.5 py-1 leading-snug font-semibold text-on-written">{children}</span>
);

const kinds = [
  { name: "Rules", people: ["Every rule"], learned: [] },
  { name: "Machine learning", people: ["Examples", "Which clues to look at"], learned: ["How much each clue counts"] },
  { name: "Deep learning", people: ["Examples"], learned: ["Which clues to look at", "How much each clue counts"] },
  { name: "LLM", people: ["A request in plain words"], learned: ["Patterns in language, learned earlier from huge amounts of text"] },
];

/** What people provide, and what the program works out. */
export const WhoDecides = () => (
  <Playground title="Who decides what the program does?">
    <ul className="space-y-2.5">
      {kinds.map(({ name, people, learned }) => (
        <li key={name} className="grid gap-x-5 gap-y-2 rounded-xl bg-raised p-4 sm:grid-cols-[150px_1fr_1fr]">
          <span className="text-lg font-extrabold">{name}</span>
          <span className="space-y-1.5">
            <span className="block text-base text-quiet">You provide</span>
            <span className="flex flex-wrap gap-1.5">{people.map((p) => <Given key={p}>{p}</Given>)}</span>
          </span>
          <span className="space-y-1.5">
            <span className="block text-base text-quiet">It has learned</span>
            <span className="flex flex-wrap gap-1.5">{learned.length ? learned.map((l) => <Learned key={l}>{l}</Learned>) : "Nothing"}</span>
          </span>
        </li>
      ))}
    </ul>
  </Playground>
);

const flows = [
  { name: "Rules", steps: [["Rules", "A message"], ["Answer"]] },
  { name: "Machine learning: training", steps: [["Messages", "Their correct answers"], ["Model"]] },
  { name: "Machine learning: use", steps: [["Model", "A new message"], ["Answer"]] },
];

/** With rules, the logic goes in. With machine learning, the logic comes out. */
export const TwoDirections = () => (
  <Playground title="What goes in, and what comes out">
    <div className="space-y-3">
      {flows.map(({ name, steps: [input, output] }) => (
        <div key={name} className="rounded-xl bg-raised p-4">
          <p className="mb-2.5 font-semibold">{name}</p>
          <p className="flex flex-wrap items-center gap-2">
            {input?.map((x, i) => (
              <span key={x} className="contents">
                {i > 0 && <span aria-label="and">+</span>}
                <Given>{x}</Given>
              </span>
            ))}
            <span aria-label="gives">→</span>
            {output?.map((x) => <Learned key={x}>{x}</Learned>)}
          </p>
        </div>
      ))}
    </div>
  </Playground>
);

const layers = [
  { name: "Pixels", about: "Only numbers: how bright each point is", learned: false },
  { name: "First layers: edges", about: "Places where light changes to dark", learned: true },
  { name: "Next layers: corners and curves", about: "Edges that meet or bend", learned: true },
  { name: "Later layers: parts", about: "An eye, a wheel, a handle", learned: true },
  { name: "Last layer: the answer", about: "“Cat”, with a score", learned: true },
];

/** Each layer builds on the one before it. */
export const Layers = () => (
  <Playground title="From pixels to “cat”" source="Simplified example. Real layers are less tidy, and nobody tells a layer what to look for.">
    <ol className="space-y-1">
      {layers.map(({ name, about, learned }, i) => (
        <li key={name}>
          {i > 0 && <span className="block py-0.5 text-center text-quiet" aria-hidden="true">↓</span>}
          <div className={`rounded-xl p-4 ${learned ? "bg-written text-on-written" : "bg-given text-on-given"}`}>
            <p className="text-lg leading-snug font-extrabold">{name}</p>
            <p>{about}</p>
          </div>
        </li>
      ))}
    </ol>
  </Playground>
);

/** The real result that changed the field. */
export const ImageNetBars = () => (
  <Playground title="ImageNet competition, 2012: share of wrong answers" source="Top-5 error from the AlexNet paper: the right answer was not among the model's five best guesses.">
    <ul className="space-y-4">
      {[
        { name: "Deep learning (AlexNet)", error: 15.3, color: "bg-given" },
        { name: "Second place, without deep learning", error: 26.2, color: "bg-quiet" },
      ].map(({ name, error, color }) => (
        <li key={name}>
          <p className="flex justify-between gap-4 font-semibold">
            <span>{name}</span>
            <span>{error}%</span>
          </p>
          <div className="mt-1.5 h-5 rounded-md bg-raised">
            <div className={`h-full rounded-md ${color}`} style={{ width: `${(error / 30) * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  </Playground>
);

const sentence = ["The", "build", "failed", "because", "the", "tests", "timed", "out"];

/** One sentence gives many training examples, with no work by people. */
export const FreeLabels = () => (
  <Playground title="One sentence, seven training examples" source="Simplified example, with whole words as tokens.">
    <ol className="space-y-1.5">
      {sentence.slice(1).map((next, i) => (
        <li key={next + i} className="flex flex-wrap items-center gap-1 rounded-lg bg-raised px-3 py-2 text-base font-semibold">
          {sentence.slice(0, i + 1).map((word, j) => (
            <span key={j} className="rounded bg-given px-1.5 py-0.5 text-on-given">{word}</span>
          ))}
          <span className="px-1 font-normal text-quiet">next is</span>
          <span className="rounded bg-written px-1.5 py-0.5 text-on-written">{next}</span>
        </li>
      ))}
    </ol>
  </Playground>
);

const parts = [
  { name: "The app", about: "The chat window, your account, saved chats" },
  { name: "Instructions and checks", about: "Hidden instructions for the model, safety checks, limits" },
  { name: "Tools and data", about: "Web search, files, running code" },
];

export const ProductStack = () => (
  <Playground title="Inside a product like ChatGPT" source="Simplified. Each product is built in its own way.">
    <ul className="space-y-1.5">
      {parts.map(({ name, about }) => (
        <li key={name} className="rounded-xl bg-raised p-4">
          <p className="text-lg leading-snug font-extrabold">{name}</p>
          <p className="text-quiet">{about}</p>
        </li>
      ))}
      <li className="rounded-xl bg-given p-4 text-on-given">
        <p className="text-lg leading-snug font-extrabold">The model</p>
        <p>Text goes in, and the next token comes out. Nothing else.</p>
      </li>
    </ul>
  </Playground>
);

const comparison = [
  { name: "Rules", good: "Exact decisions you can write down", need: "Someone who knows the rules", fails: "On a case nobody wrote a rule for", fix: "Change the rule" },
  { name: "Machine learning", good: "One decision, made many times, from known clues", need: "Examples with correct answers", fails: "On data unlike its examples", fix: "Better examples, then train again" },
  { name: "Deep learning", good: "Images, sound and language", need: "Many examples and strong hardware", fails: "The same way, and it is hard to see why", fix: "More or better examples, then train again" },
  { name: "LLM", good: "Many language tasks, with no training by you", need: "A clear request and the right information", fails: "With a confident answer that is wrong", fix: "A better request, better information, and checks" },
];

/** The whole lesson in one table. It becomes cards on a phone. */
export const CompareKinds = () => (
  <Playground title="The four kinds, side by side">
    <div className="grid gap-3 sm:grid-cols-2">
      {comparison.map(({ name, good, need, fails, fix }) => (
        <section key={name} className="rounded-xl bg-raised p-4">
          <h3 className="text-xl font-extrabold">{name}</h3>
          <dl className="mt-2 space-y-2 leading-snug [&_dt]:text-base [&_dt]:text-quiet">
            <div><dt>Good for</dt><dd>{good}</dd></div>
            <div><dt>Needs</dt><dd>{need}</dd></div>
            <div><dt>Fails</dt><dd>{fails}</dd></div>
            <div><dt>You fix it with</dt><dd>{fix}</dd></div>
          </dl>
        </section>
      ))}
    </div>
  </Playground>
);
