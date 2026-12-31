import { Bars } from "~/components/bars";
import { Playground } from "~/components/playground";

const most = 9890;
const rows: { name: string; tokens: number; note?: string }[] = [
  { name: "On the page before you type", tokens: 7850, note: "(seven parts added together)" },
  { name: "One source file, read", tokens: 2400 },
  { name: "One test run, output", tokens: 1200 },
  { name: "Research by a subagent: used in its own window", tokens: 9890 },
  { name: "The same research: what came back to your page", tokens: 420 },
];

/** The token counts from the walk-through in the Claude Code documentation, as bars. */
export function WindowBars() {
  return (
    <Playground
      title="What takes room, in one example session"
      source="Example numbers from the Claude Code documentation, which calls them illustrative. Your project and your tool will differ. The first bar is our sum of the seven start-up parts that the page lists."
    >
      <Bars items={rows.map(({ name, tokens, note }) => ({ name, note, show: `${tokens.toLocaleString("en-US")} tokens`, size: tokens / most }))} />
    </Playground>
  );
}
