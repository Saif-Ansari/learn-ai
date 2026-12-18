import { Bars } from "~/components/bars";
import { Playground } from "~/components/playground";

/** Measured on the last story, which was not counted. See drafts and app/content/next-token/parts/ngrams.ts. */
const rows = [
  { n: 2, seen: 95.2, right: 15.5 },
  { n: 3, seen: 68.0, right: 12.3 },
  { n: 4, seen: 30.7, right: 5.7 },
  { n: 5, seen: 10.0, right: 2.2 },
];

export const SeenBars = () => (
  <Playground title="In a new story, how often were the last words already in the book?" source="Our own count: 11 stories counted, tested on the 11,422 tokens of the 12th.">
    <Bars items={rows.map(({ n, seen }) => ({ name: `Last ${n - 1} ${n === 2 ? "word" : "words"}`, show: `${seen}%`, size: seen / 100, strong: n === 4 }))} />
  </Playground>
);

export const RightBars = () => (
  <Playground title="Next token guessed right in the new story" source="Our own count. When the words were never in the book, the model has no answer, and that counts as wrong.">
    <Bars items={rows.map(({ n, right }) => ({ name: `Last ${n - 1} ${n === 2 ? "word" : "words"}`, show: `${right}%`, size: right / 20 }))} />
  </Playground>
);

const loop = ["The build", "The build failed", "The build failed because", "The build failed because the"];

/** Writing is the same prediction, repeated. */
export const WriteLoop = () => (
  <Playground title="Writing, one token at a time">
    <ol className="space-y-1.5">
      {loop.map((text, i) => (
        <li key={text} className="flex flex-wrap items-center gap-2 rounded-lg bg-raised px-3 py-2 font-semibold">
          <span className="text-base font-normal text-quiet">Step {i + 1}</span>
          <span>{text}</span>
          <span className="font-normal text-quiet">→ chances for every token → pick one →</span>
          <span className="rounded bg-written px-1.5 text-on-written">{["failed", "because", "the", "tests"][i]}</span>
        </li>
      ))}
    </ol>
  </Playground>
);
