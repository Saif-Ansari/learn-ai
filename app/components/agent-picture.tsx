import type { Token } from "../curriculum";
import { Tokens } from "./tokens";

const rows: { label: string; tokens: Token[] }[] = [
  { label: "You give", tokens: ["Goal", "Context", "Constraints", "Done when"].map((text) => ({ text, kind: "given" })) },
  { label: "The agent writes", tokens: ["plan", "diff", "test run"].map((text) => ({ text, kind: "written" })) },
  { label: "You decide", tokens: ["Review", "Verify"].map((text) => ({ text, kind: "outline" })) },
];

/** The picture at the top of the AI-assisted engineering path: who does what. */
export function AgentPicture() {
  return (
    <div className="space-y-4 rounded-[20px] bg-page p-5 lg:w-[520px] lg:shrink-0 lg:p-7">
      {rows.map(({ label, tokens }) => (
        <div key={label} className="space-y-2">
          <p className="font-semibold">{label}</p>
          <div className="text-xl lg:text-[23px]">
            <Tokens tokens={tokens} />
          </div>
        </div>
      ))}
      <p className="text-quiet">Simplified example</p>
    </div>
  );
}
