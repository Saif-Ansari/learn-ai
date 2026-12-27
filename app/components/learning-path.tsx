import type { ReactNode } from "react";
import { findPlace, isReady, lessonsIn, part1, part2, type Lesson, type PathInfo, type ReadyLesson } from "../curriculum";
import { useProgress } from "../progress";
import { Icon } from "./icons";
import { Tokens } from "./tokens";
import { TopicList } from "./topic-list";

const laterCount = part2.reduce((sum, m) => sum + m.lessonCount, 0);

/** The modules and lessons of one learning path. `children` is the line under the heading. */
export function LearningPath({ path, heading, children }: { path: PathInfo; heading: string; children: ReactNode }) {
  const { modules } = path;
  // "Module 2" starts at lesson 5 when module 1 has four lessons.
  const firstLessonOf = (moduleIndex: number) =>
    1 + modules.slice(0, moduleIndex).reduce((sum, m) => sum + m.lessons.length, 0);
  // One open lesson keeps the list short: the last opened one, or the first that is written.
  const current = findPlace(useProgress().last);
  const open = current?.learningPath === path ? current.lesson : lessonsIn(path).find(isReady);

  return (
    <section id="path" aria-labelledby="path-title" className="pt-14 pb-6 lg:pt-20">
      <h2 id="path-title" className="text-4xl leading-[1.08] font-extrabold tracking-tight lg:text-[52px]">
        {heading}
      </h2>
      <p className="mt-2.5 text-lg">{children}</p>
      <div className="mt-7 lg:mt-10">
        {modules.map((module, i) => (
          <section
            key={module.title}
            aria-labelledby={`module-${i + 1}`}
            className="grid gap-3 border-t-3 border-ink pt-7 pb-9 lg:grid-cols-[400px_1fr] lg:gap-18 lg:pb-12"
          >
            <div className="space-y-3">
              <h3 id={`module-${i + 1}`} className="text-[26px] leading-tight font-extrabold tracking-tight lg:text-[32px]">
                {i + 1}. {module.title}
              </h3>
              <p className="text-quiet">
                {path.needsLabel}: {module.needs}
              </p>
              <div className="text-[17px]">
                <Tokens tokens={module.tokens} />
              </div>
            </div>
            <ol>
              {module.lessons.map((lesson, j) => (
                <li key={lesson.title} className="border-b border-line">
                  <LessonRow lesson={lesson} number={firstLessonOf(i) + j} isOpen={lesson === open} />
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </section>
  );
}

function LessonRow({ lesson, number, isOpen }: { lesson: Lesson; number: number; isOpen: boolean }) {
  if (isReady(lesson)) return <OpenLesson lesson={lesson} number={number} isOpen={isOpen} />;
  return (
    <div className="flex min-h-15 items-center gap-3.5 py-2 text-quiet">
      <LessonNumber>{number}</LessonNumber>
      <span className="flex-1 text-lg leading-snug">{lesson.title}</span>
      <span>Planned</span>
    </div>
  );
}

function OpenLesson({ lesson, number, isOpen }: { lesson: ReadyLesson; number: number; isOpen: boolean }) {
  const { last, read } = useProgress();
  const current = findPlace(last);
  return (
    <details open={isOpen} className="group">
      <summary className="flex min-h-15 cursor-pointer list-none items-center gap-3.5 rounded-lg py-2 [&::-webkit-details-marker]:hidden">
        <LessonNumber>{number}</LessonNumber>
        <span className="flex-1 text-lg leading-snug font-semibold">{lesson.title}</span>
        <span className="shrink-0">
          {read.includes(lesson.id) ? "Read" : `${lesson.topics.length} topics`}
          {lesson.minutes && !read.includes(lesson.id) && <span className="hidden sm:inline">, about {lesson.minutes} min</span>}
        </span>
        <Icon name="down" className="size-5 transition-transform group-open:rotate-180 motion-reduce:transition-none" />
      </summary>
      <div className="pb-4 sm:pl-[26px]">
        <TopicList lesson={lesson} current={current} />
      </div>
    </details>
  );
}

function LessonNumber({ children }: { children: number }) {
  return <span className="w-6 shrink-0 text-[17px] font-semibold text-quiet">{children}</span>;
}

export function LaterModules() {
  return (
    <section aria-labelledby="part-2" className="bg-playground py-14 lg:py-18">
      <div className="page-width">
        <h2 id="part-2" className="text-4xl leading-[1.08] font-extrabold tracking-tight lg:text-[52px]">
          Part 2. Build with LLMs
        </h2>
        <p className="mt-2.5 text-lg">{laterCount} planned lessons. One task board app grows through every module.</p>
        <ol className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {part2.map((module, i) => (
            <li key={module.title} className="space-y-1.5 border-t-3 border-ink pt-4">
              <h3 className="text-2xl leading-tight font-extrabold">
                {part1.length + i + 1}. {module.title}
              </h3>
              <p className="text-[17px] text-quiet">{module.covers}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
