/**
 * Makes public/data/sms.json from the SMS Spam Collection (Almeida and Hidalgo, 2011, CC BY 4.0):
 * https://archive.ics.uci.edu/dataset/228/sms+spam+collection
 *
 * Run: node scripts/build-sms-data.ts <path to SMSSpamCollection>
 *
 * - Repeated messages are removed. If the same message were in both the training and the test part,
 *   the test would look better than it is.
 * - Long numbers are removed. In many good messages the collectors replaced numbers with "<#>", but in
 *   spam they did not. A filter would learn how the data was prepared, not what spam looks like.
 * - The first 1,000 messages are the test part, and the rest are the training part. This must match
 *   app/content/ai-and-llms/parts/messages.ts.
 * - Only words are kept, as numbers into a word list. The word list comes from the training part only,
 *   so the test messages have no say in it. Words used once in the training part, such as most names,
 *   are left out. A word that is not in the list is dropped, and the filter would count it 0 anyway.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { toWords } from "../app/content/ai-and-llms/parts/filter.ts";

const file = process.argv[2];
if (!file) throw new Error("Give the path to the SMSSpamCollection file.");

// The file has web codes such as "&amp;", and "&lt;#&gt;" where a number was.
const clean = (text: string) =>
  text.replace(/&lt;.{0,12}?&gt;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

const unique = new Map<string, { spam: boolean; words: string[] }>();
for (const line of readFileSync(file, "utf8").split("\n")) {
  const [label, text] = line.split("\t");
  if (!text) continue;
  const key = text.toLowerCase().replace(/\s+/g, " ").trim();
  if (!unique.has(key)) unique.set(key, { spam: label === "spam", words: toWords(clean(text)) });
}
const messages = [...unique.values()];

// Mix the order in a way that gives the same result every time.
let seed = 42;
const random = () => {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return seed / 2147483648;
};
for (let i = messages.length - 1; i > 0; i--) {
  const j = Math.floor(random() * (i + 1));
  [messages[i], messages[j]] = [messages[j]!, messages[i]!];
}

// The first 1,000 are kept for testing. Only the training part may choose the word list.
const testSize = 1000;
const uses = new Map<string, number>();
for (const { words } of messages.slice(testSize)) for (const word of words) uses.set(word, (uses.get(word) ?? 0) + 1);
const list = [...uses].filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1]).map(([word]) => word);
const idOf = new Map(list.map((word, i) => [word, i]));
// Each message is [1 for spam or 0 for good, then its word numbers].
const encode = (m: { spam: boolean; words: string[] }) =>
  [m.spam ? 1 : 0, ...m.words.flatMap((w) => idOf.get(w) ?? [])];

writeFileSync("public/data/sms.json", JSON.stringify({ list, messages: messages.map(encode) }));
console.log(messages.length, "messages,", messages.filter((m) => m.spam).length, "spam,", list.length, "words");
