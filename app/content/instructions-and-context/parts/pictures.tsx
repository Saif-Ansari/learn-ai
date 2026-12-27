import { Playground } from "~/components/playground";

const row = "rounded-md px-3 py-2 font-semibold";
const given = `${row} bg-given text-on-given`;
const written = `${row} bg-written text-on-written`;

const before = ["The tool’s own instructions", "Instruction files, such as CLAUDE.md or AGENTS.md", "The tools the agent can use", "Saved notes, in some tools"];
const during = ["Your messages", "Files it read, and results of commands it ran"];
const missing = ["What you meant but did not write", "What your team decided", "Yesterday’s session, except saved notes", "Files it has not opened", "The app in your browser"];

/** The page as a stack: what is on it before the first message, what is added, and what stays outside. */
export function PagePicture() {
  return (
    <Playground title="What the model has when it writes its next reply" source="Simplified example. The exact parts differ between tools.">
      <div className="space-y-4 rounded-xl bg-raised p-4 ring-2 ring-line ring-inset">
        <div className="space-y-1.5">
          <p className="font-semibold">On the page before you type</p>
          {before.map((text) => (
            <p key={text} className={given}>
              {text}
            </p>
          ))}
        </div>
        <div className="space-y-1.5">
          <p className="font-semibold">Added while you work</p>
          {during.map((text) => (
            <p key={text} className={given}>
              {text}
            </p>
          ))}
          <p className={written}>The model’s own earlier replies</p>
        </div>
      </div>
      <div className="mt-4 space-y-1.5 rounded-xl p-4 outline-2 -outline-offset-2 outline-quiet outline-dashed">
        <p className="font-semibold">Not on the page</p>
        <ul className="flex flex-wrap gap-1.5">
          {missing.map((text) => (
            <li key={text} className={`${row} bg-gone text-on-gone`}>
              {text}
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-4">Blue is text that was given to the model. Orange is text the model wrote. Grey is what it cannot see.</p>
    </Playground>
  );
}
