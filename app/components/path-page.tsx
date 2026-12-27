import type { ReactNode } from "react";
import { Link } from "react-router";
import { isReady, lessonsIn, topicPath, type PathInfo } from "../curriculum";
import { ContinueCard } from "./continue-card";
import { LearningPath } from "./learning-path";
import { SiteNav } from "./site-nav";

type Props = {
  path: PathInfo;
  /** The large title on the blue header. */
  title: string;
  about: string;
  picture: ReactNode;
  /** The heading above the list of lessons, and the line under it. */
  heading: string;
  intro: ReactNode;
  /** Anything after the list, as wide as the screen. */
  children?: ReactNode;
};

/** The page of one learning path. Both paths use it, so they look and work the same. */
export function PathPage({ path, title, about, picture, heading, intro, children }: Props) {
  const lessons = lessonsIn(path);
  const first = lessons.find(isReady);
  return (
    <>
      <title>{`${path.title} | Learn AI`}</title>
      <meta name="description" content={path.about} />
      <header className="on-header bg-header text-white">
        <SiteNav />
        <div className="page-width flex flex-col gap-9 pt-7 pb-10 lg:flex-row lg:items-center lg:gap-18 lg:pt-14 lg:pb-20">
          <div className="space-y-5.5 lg:flex-1">
            <h1 className="text-[44px] leading-[1.08] font-extrabold tracking-tight text-balance lg:text-[64px] xl:text-[72px]">{title}</h1>
            <p className="max-w-[560px] text-xl leading-normal lg:text-[22px]">{about}</p>
            {first && (
              <Link
                to={topicPath(first.id, first.topics[0]!.id)}
                className="inline-flex min-h-[52px] items-center rounded-xl bg-white px-6 text-lg font-semibold text-[#1f2328]"
              >
                Start lesson {lessons.indexOf(first) + 1}
              </Link>
            )}
          </div>
          <div className="text-ink">{picture}</div>
        </div>
      </header>
      <main>
        <div className="page-width">
          <ContinueCard />
          <LearningPath path={path} heading={heading}>
            {intro}
          </LearningPath>
        </div>
        {children}
      </main>
    </>
  );
}
