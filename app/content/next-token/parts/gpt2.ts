/**
 * Real next-token chances from GPT-2 small (124M parameters, MIT license), calculated once by us with
 * Transformers.js and the model files from https://huggingface.co/Xenova/gpt2. The ten likeliest tokens, in percent.
 * A token often starts with a space: " time" is one token.
 */
export const chances: Record<string, [token: string, percent: number][]> = {
  "The capital of Japan is": [[" the", 9.4], [" Tokyo", 6.7], [" home", 6.4], [" a", 4.2], [" now", 3.8], [" located", 2.9], [" known", 2.7], [" Japan", 2.6], [" in", 2], [" also", 1.7]],
  "To undo the last commit, run git": [[" pull", 23.2], [" reset", 12.6], [" push", 12.5], [" checkout", 10.5], [" commit", 4.2], [" remote", 3], [" diff", 3], [" fetch", 2.4], [" clone", 2.1], [" log", 2.1]],
  "Thank you very much for your": [[" support", 19.3], [" time", 8.9], [" continued", 6.4], [" help", 4.7], [" patience", 4.4], [" interest", 3.2], [" service", 2.3], [" hard", 1.8], [" kind", 1.8], [" understanding", 1.5]],
  "for (let i = 0; i < items.length;": [[" i", 72.5], [" ++", 25.6], ["i", 0.8], [" ii", 0.1], [" )", 0.1], [" j", 0.1], [" -", 0], [")", 0], [" I", 0], [" 0", 0]],
  "2 + 2 =": [[" 3", 10.2], [" 1", 9.2], [" 2", 8.4], [" 0", 7.5], [" 4", 5.5], [" 5", 3.2], [" -", 3], [" 6", 2.1], [" +", 1.8], [" 10", 1.6]],
  "Once upon a": [[" time", 17.7], [" certain", 8.5], [" moment", 3.1], [" visit", 2.9], [" while", 1.6], [" short", 1.4], [" second", 1.3], [" successful", 1.3], [" sudden", 1.1], [" long", 0.8]],
  "The developer pushed the fix, and the tests": [[" were", 23.7], [" are", 7.7], [" went", 3.2], [" showed", 2.7], [" that", 2.7], [" have", 2.6], [" continued", 2], [" for", 1.9], [" and", 1.5], [" will", 1.4]],
  "My sister is a pilot. Yesterday she told me about her job. She said that she loves to": [[" fly", 62.8], [" work", 3.3], [" pilot", 3], [" do", 2.8], [" be", 2], [" go", 1.9], [" take", 1], [" get", 0.9], [" talk", 0.8], [" see", 0.8]],
  "My sister is a chef. Yesterday she told me about her job. She said that she loves to": [[" cook", 69.1], [" eat", 5.1], [" make", 3], [" bake", 2.2], [" work", 2], [" do", 1.1], [" go", 1], [" serve", 0.8], [" be", 0.7], [" have", 0.6]],
  "She plays the piano. Every evening she sits down and plays the": [[" piano", 47.6], [" violin", 2.5], [" guitar", 2], [" same", 1.9], [" keys", 1.4], [" song", 1.2], [" sax", 1], [" first", 0.9], [" keyboard", 0.9], [" music", 0.9]],
  "She plays tennis. Every evening she goes out and plays the": [[" game", 9.1], [" piano", 8.8], [" tennis", 5.4], [" same", 4.3], [" best", 2.1], [" ball", 1.6], [" first", 1.4], [" guitar", 0.9], [" most", 0.9], [" violin", 0.9]],
  "He left his umbrella at home, so when the rain started he got": [[" up", 22.5], [" out", 14.4], [" a", 8.3], [" it", 4.2], [" to", 4.1], [" in", 3.2], [" the", 2.4], [" his", 2.4], [" back", 2.3], [" on", 2]],
};
