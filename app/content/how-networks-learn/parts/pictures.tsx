import { Playground } from "~/components/playground";

const parts = [
  { name: "Training", count: "3,000 digits", who: "30 writers", use: "The network learns from these.", style: "bg-given text-on-given", size: 3000 },
  { name: "Validation", count: "823 digits", who: "the same 30 writers", use: "We compare settings with these.", style: "bg-written text-on-written", size: 823 },
  { name: "Test", count: "1,797 digits", who: "13 other writers", use: "Used once, at the end.", style: "bg-raised ring-2 ring-ink ring-inset", size: 1797 },
];

/** The three parts of the data and who wrote them. */
export const Split = () => (
  <Playground title="Three parts, three jobs" source="The widths are not to scale.">
    <ul className="space-y-2">
      {parts.map(({ name, count, who, use, style, size }) => (
        <li key={name}>
          <div className={`rounded-xl p-4 ${style}`} style={{ width: `${Math.max(55, (size / 3000) * 100)}%` }}>
            <p className="text-lg leading-snug font-extrabold">{name}: {count}</p>
            <p>By {who}. {use}</p>
          </div>
        </li>
      ))}
    </ul>
  </Playground>
);

const loop = [
  { name: "Forward", about: "Run a few examples through the network." },
  { name: "Loss", about: "Measure how wrong the answers are." },
  { name: "Backward", about: "Work out how each weight changed the loss." },
  { name: "Update", about: "Change every weight a little, against its slope." },
];

/** Training is this loop, many thousands of times. */
export const TrainingLoop = () => (
  <Playground title="One training step" source="Then the next batch, and again, many thousands of times.">
    <ol className="grid gap-2 sm:grid-cols-4">
      {loop.map(({ name, about }, i) => (
        <li key={name} className={`rounded-xl p-4 ${i === 2 ? "bg-written-soft" : "bg-raised"}`}>
          <p className="text-lg font-extrabold">{i + 1}. {name}</p>
          <p>{about}</p>
        </li>
      ))}
    </ol>
  </Playground>
);
