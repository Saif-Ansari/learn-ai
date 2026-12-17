import { Link } from "react-router";
import { ContinueCard } from "../components/continue-card";
import { LaterModules, LearningPath } from "../components/learning-path";
import { NextTokenPicture } from "../components/next-token-picture";
import { ThemeButton } from "../components/theme-button";
import { Logo } from "../components/tokens";
import { topicPath } from "../curriculum";

export default function Home() {
  return (
    <>
      <title>Learn AI: understand how LLMs really work</title>
      <meta name="description" content="Understand AI from the inside out, then build with it. Free, interactive lessons for developers." />
      <header className="on-header bg-header text-white">
        <nav aria-label="Main" className="page-width flex items-center justify-between py-2">
          <span className="flex items-center gap-3 text-lg font-extrabold">
            <Logo onBlue />
            Learn AI
          </span>
          <div className="flex items-center gap-2 sm:gap-4">
            <a href="#path" className="flex min-h-11 items-center text-[17px] font-semibold underline underline-offset-4">
              Learning path
            </a>
            <div className="-mr-2.5">
              <ThemeButton />
            </div>
          </div>
        </nav>
        <div className="page-width flex flex-col gap-9 pt-7 pb-10 lg:flex-row lg:items-center lg:gap-18 lg:pt-14 lg:pb-20">
          <div className="space-y-5.5 lg:flex-1">
            <h1 className="text-[44px] leading-[1.08] font-extrabold tracking-tight text-balance lg:text-[64px] xl:text-[72px]">
              Understand how LLMs really work
            </h1>
            <p className="max-w-[560px] text-xl leading-normal lg:text-[22px]">
              Clear, interactive lessons for developers. Open the model, change things, and see why it answers the way it does.
            </p>
            <Link
              to={topicPath("ai-and-llms", "what-is-ai")}
              className="inline-flex min-h-[52px] items-center rounded-xl bg-white px-6 text-lg font-semibold text-[#141c42]"
            >
              Start lesson 1
            </Link>
          </div>
          <div className="text-ink">
            <NextTokenPicture />
          </div>
        </div>
      </header>
      <main>
        <div className="page-width">
          <ContinueCard />
          <LearningPath />
        </div>
        <LaterModules />
      </main>
    </>
  );
}
