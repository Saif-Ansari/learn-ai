import { act, cleanup, render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { afterEach, beforeEach, expect, test } from "vitest";
import { engineering, learningPaths, part1, part2 } from "../curriculum";
import { savePlace, setRead } from "../progress";
import Engineering from "./engineering";
import Home from "./home";
import Understand from "./understand";

const App = createRoutesStub([{ path: "/", Component: Understand }]);
const HomeApp = createRoutesStub([{ path: "/", Component: Home }]);
const EngineeringApp = createRoutesStub([{ path: "/", Component: Engineering }]);

beforeEach(() => localStorage.clear());
afterEach(cleanup);

test("shows the whole path, and only the written lessons open", () => {
  render(<App />);
  const lessons = part1.flatMap((m) => m.lessons);
  expect(lessons).toHaveLength(19);
  expect(part2.reduce((sum, m) => sum + m.lessonCount, 0)).toBe(23);
  for (const { title } of lessons) expect(screen.getByText(title)).toBeTruthy();
  expect(screen.getAllByText("Planned")).toHaveLength(15);
  expect(screen.getByRole("link", { name: /Deep learning$/ }).getAttribute("href")).toBe("/lessons/ai-and-llms/deep-learning");
});

test("a first visit has no Continue, and a return visit goes back to the same topic", () => {
  render(<App />);
  expect(screen.queryByRole("link", { name: "Continue" })).toBeNull();
  cleanup();

  savePlace("/lessons/ai-and-llms/deep-learning");
  render(<App />);
  expect(screen.getByText("Topic 4 of 8: Deep learning")).toBeTruthy();
  expect(screen.getByRole("link", { name: "Continue" }).getAttribute("href")).toBe("/lessons/ai-and-llms/deep-learning");
});

test.each(["not json", "null", '{"last":"/lessons/old/gone"}', '{"last":5,"read":"x"}'])("ignores saved progress it cannot use: %s", (saved) => {
  localStorage.setItem("learn-ai:progress", saved);
  render(<App />);
  expect(screen.queryByRole("link", { name: "Continue" })).toBeNull();
});

test("a lesson marked as read says so, and can be undone", () => {
  setRead("ai-and-llms", true);
  render(<App />);
  expect(screen.getByText("Read")).toBeTruthy();
  act(() => setRead("ai-and-llms", false));
  expect(screen.queryByText("Read")).toBeNull();
});

test("Home offers both paths, and each one opens its own page", () => {
  render(<HomeApp />);
  for (const { title, home } of learningPaths) {
    expect(screen.getByRole("link", { name: `Open this path: ${title}` }).getAttribute("href")).toBe(home);
  }
});

test("the engineering path shows every lesson, and its written lesson opens", () => {
  render(<EngineeringApp />);
  const lessons = engineering.flatMap((m) => m.lessons);
  expect(lessons).toHaveLength(18);
  for (const { title } of lessons) expect(screen.getByText(title)).toBeTruthy();
  expect(screen.getByRole("link", { name: /The six parts of a task prompt$/ }).getAttribute("href")).toBe("/lessons/task-prompts/six-parts");
});
