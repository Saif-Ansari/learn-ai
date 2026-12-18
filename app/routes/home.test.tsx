import { act, cleanup, render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { afterEach, beforeEach, expect, test } from "vitest";
import { part1, part2 } from "../curriculum";
import { savePlace, setRead } from "../progress";
import Home from "./home";

const App = createRoutesStub([{ path: "/", Component: Home }]);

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
