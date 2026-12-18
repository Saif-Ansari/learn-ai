/**
 * Makes public/data/book.txt from The Adventures of Sherlock Holmes by Arthur Conan Doyle (1892, public domain):
 * https://www.gutenberg.org/ebooks/1661
 *
 * Run: node scripts/build-book-data.ts <path to the plain text file>
 *
 * Keeps only the stories, in lowercase, as words and punctuation with a space between them.
 * The second line is the last story. It is kept apart for testing.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { toTokens } from "../app/content/next-token/parts/ngrams.ts";

const file = process.argv[2];
if (!file) throw new Error("Give the path to the plain text file.");
const text = readFileSync(file, "utf8");
const stories = text.slice(text.indexOf("To Sherlock Holmes she is always"), text.indexOf("*** END OF"));
const last = stories.indexOf("XII. THE ADVENTURE OF THE COPPER BEECHES");
if (last < 0) throw new Error("The last story was not found.");
// Story titles are lines in capitals, sometimes with only a number.
const clean = (part: string) => toTokens(part.split("\n").filter((line) => !/^[IVX]+\.|^[^a-z]{8,}$/.test(line.trim())).join("\n"));
const parts = [clean(stories.slice(0, last)), clean(stories.slice(last))];
writeFileSync("public/data/book.txt", parts.map((p) => p.join(" ")).join("\n"));
console.log(parts.map((p) => p.length), "words and punctuation marks");
