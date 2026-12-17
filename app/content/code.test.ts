import { execFileSync } from "node:child_process";
import { globSync, readFileSync } from "node:fs";
import { expect, test } from "vitest";

/** Runs every code example in both languages and compares the result with the output shown in the lesson. */
const files = globSync("app/content/**/*.mdx");

const block = (text: string, language: string) => text.match(new RegExp("```" + language + "\\n(.*?)```", "s"))?.[1] ?? "";
const examples = files.flatMap((file) =>
  [...readFileSync(file, "utf8").matchAll(/<CodeTabs>(.*?)<\/CodeTabs>/gs)].map(([, tabs = ""], i) => ({ name: `${file} ${i + 1}`, tabs })),
);

test.each(examples)("$name", ({ tabs }) => {
  const output = block(tabs, "text");
  expect(output).not.toBe("");
  expect(execFileSync("node", ["--input-type=module-typescript", "-e", block(tabs, "ts")], { encoding: "utf8" })).toBe(output);
  expect(execFileSync("python3", ["-c", block(tabs, "python")], { encoding: "utf8" })).toBe(output);
});
