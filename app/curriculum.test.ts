import { expect, test } from "vitest";
import { findPlace, places } from "./curriculum";

test("every link is different", () => {
  expect(new Set(places.map((p) => p.path)).size).toBe(places.length);
});

test("every topic has a file, and every file is a topic", () => {
  const files = Object.keys(import.meta.glob("./content/**/*.mdx"));
  expect(files.sort()).toEqual(places.map((p) => `./content/${p.lesson.id}/${p.topic.id}.mdx`).sort());
});

test("a link finds its topic, with or without a slash at the end", () => {
  expect(findPlace("/lessons/ai-and-llms/rules/")).toMatchObject({ number: 2 });
  expect(findPlace("/lessons/ai-and-llms/unknown")).toBeUndefined();
  expect(findPlace(null)).toBeUndefined();
});
