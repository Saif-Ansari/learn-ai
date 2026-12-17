import { Link } from "react-router";
import { isReady, part1, part2, topicPath, type Lesson, type ReadyLesson } from "../curriculum";
import { Tokens } from "./tokens";

const lessonCount = part1.reduce((sum, m) => sum + m.lessons.length, 0);
const laterCount = part2.reduce((sum, m) => sum + m.lessonCount, 0);

// "Module 2" starts at lesson 5, because module 1 has four lessons.
const firstLessonOf = (moduleIndex: number) =>
  1 + part1.slice(0, moduleIndex).reduce((sum, m) => sum + m.lessons.length, 0);

export function LearningPath() {
  return (
    <section id="path" aria-labelledby="part-1" className="pt-14 pb-6 lg:pt-20">
      <h2 id="part-1" className="text-4xl leading-[1.08] font-extrabold tracking-tight lg:text-[52px]">
        Part 1. Understand LLMs
      </h2>
      <p className="mt-2.5 text-lg">
        {lessonCount} lessons, in order. Each one uses only what came before it. Lesson 1 comes first, and the rest are planned.
      </p>
      <div className="mt-7 lg:mt-10">
        {part1.map((module, i) => (
          <section
            key={module.title}
            aria-labelledby={`module-${i + 1}`}
            className="grid gap-3 border-t-3 border-ink pt-7 pb-9 lg:grid-cols-[400px_1fr] lg:gap-18 lg:pb-12"
          >
            <div className="space-y-3">
              <h3 id={`module-${i + 1}`} className="text-[26px] leading-tight font-extrabold tracking-tight lg:text-[32px]">
                {i + 1}. {module.title}
              </h3>
              <p className="text-quiet">Needed first: {module.needs}</p>
              <div className="text-[17px]">
                <Tokens tokens={module.tokens} />
              </div>
            </div>
            <ol>
              {module.lessons.map((lesson, j) => (
                <li key={lesson.title} className="border-b border-line">
                  <LessonRow lesson={lesson} number={firstLessonOf(i) + j} />
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </section>
  );
}

function LessonRow({ lesson, number }: { lesson: Lesson; number: number }) {
  if (isReady(lesson)) return <OpenLesson lesson={lesson} number={number} />;
  return (
    <div className="flex min-h-15 items-center gap-3.5 py-2 text-quiet">
      <LessonNumber>{number}</LessonNumber>
      <span className="flex-1 text-lg leading-snug">{lesson.title}</span>
      <span>Planned</span>
    </div>
  );
}

function OpenLesson({ lesson, number }: { lesson: ReadyLesson; number: number }) {
  return (
    <details open className="group">
      <summary className="flex min-h-15 cursor-pointer list-none items-center gap-3.5 rounded-lg py-2 [&::-webkit-details-marker]:hidden">
        <LessonNumber>{number}</LessonNumber>
        <span className="flex-1 text-lg leading-snug font-semibold">{lesson.title}</span>
        <span className="shrink-0">{lesson.topics.length} topics</span>
        <svg
          viewBox="0 0 24 24"
          className="size-5 shrink-0 fill-none stroke-current stroke-[2.6] transition-transform group-open:rotate-180 motion-reduce:transition-none"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 9l7 7 7-7" />
        </svg>
      </summary>
      <ol className="pb-4 sm:pl-[26px]">
        {lesson.topics.map((topic, i) => (
          <li key={topic.id}>
            <Link
              to={topicPath(lesson.id, topic.id)}
              className="flex min-h-12 items-center gap-3.5 rounded-[10px] px-3 py-1 text-[17px] leading-snug hover:bg-playground"
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-md border-2 border-line text-[15px] font-semibold text-quiet">
                {i + 1}
              </span>
              {topic.title}
            </Link>
          </li>
        ))}
      </ol>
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
