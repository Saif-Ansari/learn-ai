/** The small network of lessons 2 and 3: 64 pixels, one hidden layer, 10 scores. No library, so every step can be read. */

/** A picture of 8 by 8 pixels, from 0 (empty) to 1 (full of ink), and the digit its writer meant. */
export type Digit = { pixels: number[]; label: number };
/** One row of weights and one bias for each neuron. */
export type Layer = { weights: number[][]; biases: number[] };
export type Network = { hidden: Layer; output: Layer };

export const relu = (n: number) => Math.max(0, n);

/** What every neuron does: multiply each input by its weight, add it all up, add the bias. */
export const sums = ({ weights, biases }: Layer, inputs: number[]) =>
  weights.map((row, n) => {
    let sum = biases[n]!;
    for (let i = 0; i < row.length; i++) sum += row[i]! * inputs[i]!;
    return sum;
  });

export const highest = (scores: number[]) => scores.indexOf(Math.max(...scores));

/** Runs the network and keeps each step, so a lesson can show it. */
export function run({ hidden, output }: Network, pixels: number[]) {
  const inside = sums(hidden, pixels).map(relu);
  const scores = sums(output, inside);
  return { inside, scores, answer: highest(scores) };
}

/** Softmax: turns scores into chances that add up to 1. */
export function toChances(scores: number[]) {
  const top = Math.max(...scores);
  const powers = scores.map((s) => Math.exp(s - top));
  const total = powers.reduce((a, b) => a + b, 0);
  return powers.map((p) => p / total);
}

/** How many answers are right, and the average loss. */
export function measure(network: Network, digits: Digit[]) {
  let right = 0;
  let loss = 0;
  for (const { pixels, label } of digits) {
    const { scores, answer } = run(network, pixels);
    if (answer === label) right++;
    loss -= Math.log(Math.max(toChances(scores)[label]!, 1e-12));
  }
  return { right, total: digits.length, loss: loss / digits.length };
}

/** Random numbers from 0 to 1 that are the same every time for the same seed (the mulberry32 method). */
export function randomFrom(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A network with small random weights. This is how training starts. */
export function newNetwork(neurons: number, random: () => number): Network {
  const layer = (inputs: number, count: number): Layer => ({
    weights: Array.from({ length: count }, () => Array.from({ length: inputs }, () => (random() - 0.5) * 2 * Math.sqrt(3 / inputs))),
    biases: Array.from({ length: count }, () => 0),
  });
  const hidden = layer(64, neurons);
  return { hidden, output: layer(neurons, 10) };
}

const emptyCopy = ({ weights, biases }: Layer): Layer => ({ weights: weights.map((row) => row.map(() => 0)), biases: biases.map(() => 0) });

/** One training step: measure the error on a few digits, send it back, and change every weight a little. */
export function learn({ hidden, output }: Network, batch: Digit[], rate: number) {
  const hiddenChange = emptyCopy(hidden);
  const outputChange = emptyCopy(output);

  for (const { pixels, label } of batch) {
    // Forward: the normal calculation.
    const inside = sums(hidden, pixels).map(relu);
    const chances = toChances(sums(output, inside));

    // Backward, output layer: how far each chance is from what it should be.
    const blame = inside.map(() => 0);
    chances.forEach((chance, n) => {
      const error = chance - (n === label ? 1 : 0);
      const row = output.weights[n]!;
      const change = outputChange.weights[n]!;
      outputChange.biases[n]! += error;
      for (let i = 0; i < inside.length; i++) {
        change[i]! += error * inside[i]!;
        blame[i]! += error * row[i]!;
      }
    });

    // Backward, hidden layer: a neuron that gave 0 had no effect, so it gets no blame.
    blame.forEach((error, n) => {
      if (inside[n] === 0) return;
      const change = hiddenChange.weights[n]!;
      hiddenChange.biases[n]! += error;
      for (let i = 0; i < pixels.length; i++) change[i]! += error * pixels[i]!;
    });
  }

  // Take a small step against the slope.
  const step = rate / batch.length;
  for (const [layer, change] of [[hidden, hiddenChange], [output, outputChange]] as const) {
    layer.weights.forEach((row, n) => {
      const c = change.weights[n]!;
      for (let i = 0; i < row.length; i++) row[i]! -= step * c[i]!;
      layer.biases[n]! -= step * change.biases[n]!;
    });
  }
}

/** One epoch: every digit once, in a new order, in batches. */
export function learnOnce(network: Network, digits: Digit[], batchSize: number, rate: number, random: () => number) {
  const mixed = [...digits];
  for (let i = mixed.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [mixed[i], mixed[j]] = [mixed[j]!, mixed[i]!];
  }
  for (let i = 0; i < mixed.length; i += batchSize) learn(network, mixed.slice(i, i + batchSize), rate);
}

/** Moves the picture to the right. Pixels that leave the picture are lost. */
export const moveRight = (pixels: number[], by: number) => pixels.map((_, i) => (i % 8 >= by ? pixels[i - by]! : 0));
