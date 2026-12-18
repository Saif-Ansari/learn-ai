/** Splits text into lowercase words and punctuation marks. Real models use smaller pieces. Lesson 5 is about that. */
export const toTokens = (text: string) =>
  text.toLowerCase().replace(/[’‘]/g, "'").replace(/[_“”]/g, "").match(/[a-z]+(?:'[a-z]+)*|\d+|[.,!?;]/g) ?? [];

/** For every group of words: what came next in the text, and how often. */
export type Counts = Map<string, Map<string, number>>;

/** n is the size of the group with the next word included, so n = 3 looks at 2 words. */
export function count(tokens: string[], n: number): Counts {
  const counts: Counts = new Map();
  for (let i = n - 1; i < tokens.length; i++) {
    const before = tokens.slice(i - n + 1, i).join(" ");
    const next = tokens[i]!;
    let nexts = counts.get(before);
    if (!nexts) counts.set(before, (nexts = new Map()));
    nexts.set(next, (nexts.get(next) ?? 0) + 1);
  }
  return counts;
}

export type Guess = { token: string; count: number; chance: number };

/** The next tokens, most likely first. Empty if this group of words was never in the text. */
export function guesses(counts: Counts, context: string[], n: number): Guess[] {
  const nexts = counts.get(n === 1 ? "" : context.slice(1 - n).join(" "));
  if (!nexts || context.length < n - 1) return [];
  const total = [...nexts.values()].reduce((a, b) => a + b, 0);
  return [...nexts].map(([token, count]) => ({ token, count, chance: count / total })).sort((a, b) => b.count - a.count);
}

/** Picks one by its chance: 20% means 20 times in 100. */
export function pick(options: Guess[], random: number): Guess | undefined {
  let left = random;
  for (const option of options) {
    left -= option.chance;
    if (left < 0) return option;
  }
  return options.at(-1);
}

/** Puts the spaces back where people expect them. */
export const toText = (tokens: string[]) => tokens.join(" ").replace(/ ([.,!?;])/g, "$1");
