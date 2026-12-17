import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test } from "vitest";
import SetupCheck from "../content/setup-check.mdx";

afterEach(cleanup);

test("a component inside an MDX file works", async () => {
  const user = userEvent.setup();
  render(<SetupCheck />);

  expect(screen.queryByText("failed")).toBeNull();
  await user.click(screen.getByRole("button", { name: "Add the next token" }));
  expect(screen.getByText("failed")).toBeTruthy();

  await user.click(screen.getByRole("button", { name: "Add the next token" }));
  await user.click(screen.getByRole("button", { name: "Start again" }));
  expect(screen.queryByText("failed")).toBeNull();
});
