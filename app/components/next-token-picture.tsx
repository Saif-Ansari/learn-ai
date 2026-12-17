import { Tokens } from "./tokens";

const sentence = ["The", "build", "failed", "because", "the"];
const guesses = [
  { word: "tests", chance: 46 },
  { word: "config", chance: 23 },
  { word: "server", chance: 15 },
  { word: "network", chance: 7 },
];
const others = 100 - guesses.reduce((sum, g) => sum + g.chance, 0);

/** The picture at the top of Home: a sentence and the chances for its next token. */
export function NextTokenPicture() {
  return (
    <div className="space-y-4 rounded-[20px] bg-page p-5 lg:w-[520px] lg:shrink-0 lg:p-7">
      <div className="text-xl lg:text-[23px]">
        <Tokens tokens={[...sentence.map((text) => ({ text, kind: "given" as const })), { text: "", kind: "empty" }]} />
      </div>
      <div className="space-y-2">
        <p className="font-semibold">What comes next?</p>
        <ul className="space-y-1.5 rounded-xl bg-playground p-2">
          {guesses.map(({ word, chance }, i) => (
            <li key={word} className="relative flex h-[38px] items-center justify-between overflow-hidden rounded-lg bg-raised px-3.5 text-[17px] font-semibold">
              <span
                className={`absolute inset-y-0 left-0 rounded-lg ${i === 0 ? "bg-written" : "bg-written-soft"}`}
                style={{ width: `${chance * 0.8}%` }}
              />
              <span className={`relative ${i === 0 ? "text-on-written" : ""}`}>{word}</span>
              <span className="relative">{chance}%</span>
            </li>
          ))}
          <li className="flex justify-between px-3.5 py-1 text-quiet">
            <span>All other tokens together</span>
            <span className="font-semibold">{others}%</span>
          </li>
        </ul>
      </div>
      <p className="text-quiet">Simplified example</p>
    </div>
  );
}
