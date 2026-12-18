/**
 * Makes the digit files from Optical Recognition of Handwritten Digits (Alpaydin and Kaynak, 1998, CC BY 4.0):
 * https://archive.ics.uci.edu/dataset/80/optical+recognition+of+handwritten+digits
 *
 * Run: node scripts/build-digits-data.ts <folder with optdigits.tra and optdigits.tes>
 *
 * - public/data/digits.json: 1,797 test digits by 13 writers, and the networks of lesson 2, trained on the digits below.
 * - public/data/digits-training.txt: 3,823 training digits by 30 other writers. Lesson 3 trains on them in the browser.
 *
 * The network's settings were fixed before looking at the test result. Add --compare for the table in the lesson.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { highest, learnOnce, measure, newNetwork, randomFrom, sums, type Digit, type Layer } from "../app/digits/network.ts";

const folder = process.argv[2];
if (!folder) throw new Error("Give the folder with optdigits.tra and optdigits.tes.");

const read = (name: string): Digit[] =>
  readFileSync(`${folder}/${name}`, "utf8").trim().split("\n").map((line) => {
    const numbers = line.split(",").map(Number);
    return { pixels: numbers.slice(0, 64).map((n) => n / 16), label: numbers[64]! };
  });
const training = read("optdigits.tra");
const test = read("optdigits.tes");

function train(neurons: number, seed: number) {
  const random = randomFrom(seed);
  const network = newNetwork(neurons, random);
  for (let epoch = 0; epoch < 30; epoch++) learnOnce(network, training, 16, 0.1, random);
  return network;
}

/** The same without a hidden layer: ten neurons that look straight at the pixels. */
function trainSingle() {
  const layer: Layer = { weights: Array.from({ length: 10 }, () => Array(64).fill(0)), biases: Array(10).fill(0) };
  const random = randomFrom(1);
  for (let step = 0; step < 30 * training.length; step++) {
    const { pixels, label } = training[Math.floor(random() * training.length)]!;
    const scores = sums(layer, pixels);
    const top = Math.max(...scores);
    const total = scores.reduce((sum, s) => sum + Math.exp(s - top), 0);
    scores.forEach((s, n) => {
      const error = Math.exp(s - top) / total - (n === label ? 1 : 0);
      for (let i = 0; i < 64; i++) layer.weights[n]![i]! -= 0.02 * error * pixels[i]!;
      layer.biases[n]! -= 0.02 * error;
    });
  }
  return layer;
}

const round = ({ weights, biases }: Layer): Layer => ({
  weights: weights.map((row) => row.map((n) => Math.round(n * 1000) / 1000)),
  biases: biases.map((n) => Math.round(n * 1000) / 1000),
});
const trained = train(16, 1);
const network = { hidden: round(trained.hidden), output: round(trained.output) };
const single = round(trainSingle());
const singleRight = (digits: Digit[]) => digits.filter((d) => highest(sums(single, d.pixels)) === d.label).length;
console.log("no hidden layer: training", singleRight(training), "test", singleRight(test));
console.log("16 hidden neurons: training", measure(network, training).right, "test", measure(network, test).right);

if (process.argv.includes("--compare")) {
  for (const neurons of [2, 4, 8, 16, 32, 64]) {
    const results = [1, 2, 3, 4, 5].map((seed) => measure(train(neurons, seed), test).right);
    console.log(neurons, "neurons, 5 random starts:", results.join(" "), "average", ((results.reduce((a, b) => a + b) / 5 / test.length) * 100).toFixed(1) + "%");
  }
}

// Each digit is 64 letters, "a" for 0 to "q" for 16, and then its label.
const encode = ({ pixels, label }: Digit) => pixels.map((p) => String.fromCharCode(97 + p * 16)).join("") + label;
writeFileSync("public/data/digits-training.txt", training.map(encode).join("\n"));
writeFileSync("public/data/digits.json", JSON.stringify({ single, network, digits: test.map(encode).join("\n") }));
