import { fileHook } from "~/components/use-file";
import type { Digit, Layer, Network } from "./network";

/** Each line is 64 letters, "a" for 0 to "q" for 16, and then the digit. */
const read = (text: string): Digit[] =>
  text.split("\n").map((line) => ({
    pixels: Array.from(line.slice(0, 64), (letter) => (letter.charCodeAt(0) - 97) / 16),
    label: Number(line[64]),
  }));

/** 1,797 test digits by 13 writers, a trained network, and one without a hidden layer. */
export const useDigits = fileHook("/data/digits.json", (text) => {
  const { single, network, digits }: { single: Layer; network: Network; digits: string } = JSON.parse(text);
  return { single, network, digits: read(digits) };
});

/** 3,823 digits by the 30 training writers: the first 3,000 for training, the other 823 for validation. */
export const useTrainingDigits = fileHook("/data/digits-training.txt", (text) => {
  const all = read(text);
  return { training: all.slice(0, 3000), validation: all.slice(3000) };
});
