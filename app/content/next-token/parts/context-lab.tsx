import { useState } from "react";
import { Choice } from "~/components/choice";
import { Playground } from "~/components/playground";
import { chances } from "./gpt2";
import { GuessBars } from "./guess-bars";

const pairs = [
  { value: "job", name: "A job", prompts: ["My sister is a pilot. Yesterday she told me about her job. She said that she loves to", "My sister is a chef. Yesterday she told me about her job. She said that she loves to"] },
  { value: "evening", name: "An evening", prompts: ["She plays the piano. Every evening she sits down and plays the", "She plays tennis. Every evening she goes out and plays the"] },
] as const;

/** Two texts that end with the same words. Only the earlier words differ. */
export function ContextLab() {
  const [pair, setPair] = useState<"job" | "evening">("job");
  const { prompts } = pairs.find((p) => p.value === pair)!;
  return (
    <Playground title="Same last words, different start" source="Real chances from GPT-2 small, calculated once by us. A dot (·) is a space at the start of a token.">
      <Choice label="Example" options={pairs} value={pair} onChange={setPair} />
      <div className="mt-5 grid gap-6 md:grid-cols-2">
        {prompts.map((prompt) => (
          <div key={prompt}>
            <p className="mb-3 rounded-xl bg-raised p-4 leading-snug">{prompt} …</p>
            <GuessBars items={(chances[prompt] ?? []).slice(0, 5)} />
          </div>
        ))}
      </div>
    </Playground>
  );
}
