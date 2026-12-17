import { cleanup, render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { afterEach, beforeEach, expect, test } from "vitest";
import { part1, part2, readyLessons } from "../curriculum";
import { savePlace } from "../progress";
import Home from "./home";

const App = createRoutesStub([{ path: "/", Component: Home }]);

beforeEach(() => localStorage.clear());
afterEach(cleanup);

test("shows the whole path, and only lesson 1 opens", () => {
  render(<App />);
  const lessons = part1.flatMap((m) => m.lessons);
  expect(lessons).toHaveLength(19);
  expect(part2.reduce((sum, m) => sum + m.lessonCount, 0)).toBe(23);
  for (const { title } of lessons) expect(screen.getByText(title)).toBeTruthy();
  expect(screen.getAllByText("Planned")).toHaveLength(18);
  expect(screen.getByRole("link", { name: /Deep learning/ }).getAttribute("href")).toBe("/lessons/ai-and-llms/deep-learning");
});

test("a first visit has no Continue, and a return visit goes back to the same topic", () => {
  render(<App />);
  expect(screen.queryByRole("link", { name: "Continue" })).toBeNull();
  cleanup();

  savePlace({ lessonId: "ai-and-llms", topicId: "deep-learning" });
  render(<App />);
  expect(screen.getByText("Topic 4 of 8: Deep learning")).toBeTruthy();
  expect(screen.getByRole("link", { name: "Continue" }).getAttribute("href")).toBe("/lessons/ai-and-llms/deep-learning");
});

test.each(["not json", "null", '{"lessonId":"old","topicId":"gone"}'])("ignores saved progress it cannot use: %s", (saved) => {
  localStorage.setItem("learn-ai:last-place", saved);
  render(<App />);
  expect(screen.queryByRole("link", { name: "Continue" })).toBeNull();
});

test("IDs are unique", () => {
  const ids = readyLessons.flatMap((l) => l.topics.map((t) => `${l.id}/${t.id}`));
  expect(new Set(ids).size).toBe(ids.length);
});
