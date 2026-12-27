import { LaterModules } from "../components/learning-path";
import { NextTokenPicture } from "../components/next-token-picture";
import { PathPage } from "../components/path-page";
import { lessonsIn, understandPath } from "../curriculum";

export default function Understand() {
  return (
    <PathPage
      path={understandPath}
      title="Understand how LLMs really work"
      about="Clear, interactive lessons for developers. Open the model, change things, and see why it answers the way it does."
      picture={<NextTokenPicture />}
      heading="Part 1. Understand LLMs"
      intro={`${lessonsIn(understandPath).length} lessons, in order. Each one uses only what came before it. Module 1 is ready, and the rest are planned.`}
    >
      <LaterModules />
    </PathPage>
  );
}
