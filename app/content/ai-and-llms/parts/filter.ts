/**
 * The spam filter from topics 2 and 3. It runs in the reader's browser, on real messages.
 * This kind of model is called multinomial naive Bayes.
 */
export type Message = { words: string[]; spam: boolean };

/** The model: one number for each word, and a starting number. Above 0 points to spam. */
export type Model = { start: number; weights: Map<string, number> };

/** "Call 08001234567 NOW!" becomes ["call", "now"]. Long numbers are left out: see scripts/build-sms-data.ts. */
export const toWords = (text: string) =>
  text.toLowerCase().replace(/\+?\d{5,}/g, " ").match(/[a-z0-9£$']+/g) ?? [];

export function train(messages: Message[]): Model {
  const spam = new Map<string, number>();
  const good = new Map<string, number>();
  let spamWords = 0;
  let goodWords = 0;
  let spamMessages = 0;

  for (const message of messages) {
    const counts = message.spam ? spam : good;
    if (message.spam) spamMessages++;
    for (const word of message.words) {
      counts.set(word, (counts.get(word) ?? 0) + 1);
      if (message.spam) spamWords++;
      else goodWords++;
    }
  }

  // The + 1 stops a word seen only once from deciding everything.
  const vocabulary = new Set([...spam.keys(), ...good.keys()]);
  const weights = new Map<string, number>();
  for (const word of vocabulary) {
    const inSpam = ((spam.get(word) ?? 0) + 1) / (spamWords + vocabulary.size);
    const inGood = ((good.get(word) ?? 0) + 1) / (goodWords + vocabulary.size);
    weights.set(word, Math.log2(inSpam / inGood));
  }
  return { start: Math.log2((spamMessages + 1) / (messages.length - spamMessages + 1)), weights };
}

/** A word the model never saw counts 0. */
export const score = (model: Model, words: string[]) =>
  words.reduce((sum, word) => sum + (model.weights.get(word) ?? 0), model.start);

export type Result = { spam: number; good: number; caught: number; blocked: number };

/** Counts the spam that was caught and the good messages that were blocked by mistake. */
export function measure(messages: Message[], isSpam: (words: string[]) => boolean): Result {
  const result = { spam: 0, good: 0, caught: 0, blocked: 0 };
  for (const { words, spam } of messages) {
    const flagged = isSpam(words);
    if (spam) {
      result.spam++;
      if (flagged) result.caught++;
    } else {
      result.good++;
      if (flagged) result.blocked++;
    }
  }
  return result;
}
