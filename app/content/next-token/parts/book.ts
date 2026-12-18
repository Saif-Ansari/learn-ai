import { fileHook } from "~/components/use-file";
import { count, type Counts } from "./ngrams";

/** The stories as tokens: the first 11 to learn from, the last one kept apart for testing. */
export const useBook = fileHook("/data/book.txt", (text) => {
  const [training = "", test = ""] = text.split("\n");
  const tokens = training.split(" ");
  const cache = new Map<number, Counts>();
  return {
    tokens,
    test: test.split(" "),
    /** Counting all groups takes a moment, so each size is counted once, when it is first needed. */
    counts(n: number) {
      let counts = cache.get(n);
      if (!counts) cache.set(n, (counts = count(tokens, n)));
      return counts;
    },
    joined: ` ${training} `,
  };
});
