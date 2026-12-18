import { learnOnce, measure, newNetwork, randomFrom, type Digit, type Network } from "./network.ts";

export type Settings = {
  /** How many of the 3,000 training digits to learn from. */
  examples: number;
  neurons: number;
  batch: number;
  rate: number;
  epochs: number;
};
export type Result = ReturnType<typeof measure>;
export type Epoch = { epoch: number; training: Result; validation: Result; network: Network };

/**
 * Trains a new network and gives the result after every epoch. The same settings always give the same result,
 * so the numbers in the lessons can be checked in the playgrounds.
 */
export function* train(settings: Settings, training: Digit[], validation: Digit[]): Generator<Epoch> {
  const random = randomFrom(1);
  const network = newNetwork(settings.neurons, random);
  const used = training.slice(0, settings.examples);
  for (let epoch = 0; epoch <= settings.epochs; epoch++) {
    if (epoch > 0) learnOnce(network, used, settings.batch, settings.rate, random);
    yield { epoch, training: measure(network, used), validation: measure(network, validation), network };
  }
}
