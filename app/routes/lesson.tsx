import { useEffect, useRef } from "react";
import { Link, Outlet, useLocation } from "react-router";
import { Icon } from "../components/icons";
import { Sheet } from "../components/sheet";
import { ThemeButton } from "../components/theme-button";
import { Logo } from "../components/tokens";
import { TopicList } from "../components/topic-list";
import { findPlace, type Place } from "../curriculum";
import { savePlace, setFinished, useProgress } from "../progress";

/** Everything around a topic. The topic itself comes from app/content. */
export default function Lesson() {
  const place = findPlace(useLocation().pathname);
  // Only known topics use this layout, so this is for TypeScript.
  return place ? <LessonFrame place={place} /> : null;
}

function LessonFrame({ place }: { place: Place }) {
  const { path, lesson, topic, number } = place;
  const topicsSheet = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const shownPath = useRef(path);

  useEffect(() => savePlace(path), [path]);

  // After moving to another topic, start at its title, so a screen reader reads it out.
  useEffect(() => {
    if (shownPath.current === path) return;
    shownPath.current = path;
    heading.current?.focus({ preventScroll: true });
  }, [path]);

  return (
    <>
      <title>{`${topic.title} | Learn AI`}</title>
      <meta name="description" content={`${lesson.title}. Topic ${number}: ${topic.title}`} />

      <header className="sticky top-0 z-10 flex h-15 items-center gap-1 border-b border-line bg-page px-3 lg:px-8">
        <Link to="/" className="mr-auto flex min-h-11 items-center gap-3 px-2 text-[17px] font-extrabold">
          <Logo />
          Learn AI
        </Link>
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => topicsSheet.current?.showModal()}
          className="icon-button gap-2 px-3 font-semibold lg:hidden"
        >
          <Icon name="list" />
          Topics
        </button>
        <ThemeButton />
      </header>

      <div className="lg:grid lg:grid-cols-[320px_minmax(0,1fr)]">
        <nav aria-label="Topics in this lesson" className="hidden border-r border-line lg:block">
          <div className="sticky top-15 max-h-[calc(100dvh-60px)] overflow-y-auto px-5 py-8">
            <p className="mb-4 px-3 text-lg leading-snug font-extrabold">{lesson.title}</p>
            <TopicList lesson={lesson} current={place} />
          </div>
        </nav>

        <main className="mx-auto w-full max-w-[800px] px-5 pt-8 pb-16 lg:px-10 lg:pt-12">
          <p className="text-quiet">
            Topic {number} of {lesson.topics.length}
          </p>
          <h1
            ref={heading}
            tabIndex={-1}
            className="mt-2 text-[34px] leading-[1.1] font-extrabold tracking-tight text-balance outline-none md:text-[44px]"
          >
            {topic.title}
          </h1>
          <article className="article">
            <Outlet />
          </article>
          <FinishButton path={path} />
          <PreviousAndNext place={place} />
        </main>
      </div>

      <Sheet ref={topicsSheet} title={lesson.title} from="side">
        <TopicList lesson={lesson} current={place} onChoose={() => topicsSheet.current?.close()} />
      </Sheet>
    </>
  );
}

function FinishButton({ path }: { path: string }) {
  const isFinished = useProgress().finished.includes(path);
  return (
    <div className="mt-14">
      <button
        type="button"
        aria-pressed={isFinished}
        onClick={() => setFinished(path, !isFinished)}
        className={isFinished ? "button-line gap-2.5" : "button-main gap-2.5"}
      >
        <Icon name="tick" className="size-5" />
        {isFinished ? "Finished" : "Mark as finished"}
      </button>
    </div>
  );
}

function PreviousAndNext({ place: { lesson, number } }: { place: Place }) {
  const pathOf = (i: number) => {
    const other = lesson.topics[i];
    return other && { title: other.title, path: `/lessons/${lesson.id}/${other.id}` };
  };
  const previous = pathOf(number - 2);
  const next = pathOf(number) ?? { title: "Back to the learning path", path: "/" };

  return (
    <nav aria-label="Previous and next topic" className="mt-8 grid gap-3 border-t border-line pt-8 sm:grid-cols-2">
      {previous && (
        <Link to={previous.path} className="page-link">
          <span className="text-base text-quiet">Previous</span>
          {previous.title}
        </Link>
      )}
      <Link to={next.path} className="page-link order-first sm:order-none sm:col-start-2 sm:text-right">
        <span className="text-base text-quiet">{number < lesson.topics.length ? "Next" : "End of the lesson"}</span>
        {next.title}
      </Link>
    </nav>
  );
}
