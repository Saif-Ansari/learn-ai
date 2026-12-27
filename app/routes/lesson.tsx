import { useEffect, useRef } from "react";
import { Link, Outlet, useLocation } from "react-router";
import { Icon } from "../components/icons";
import { Sheet } from "../components/sheet";
import { ThemeButton } from "../components/theme-button";
import { Logo } from "../components/tokens";
import { TopicList } from "../components/topic-list";
import { findPlace, places, type Place } from "../curriculum";
import { savePlace, setRead, useProgress } from "../progress";

/** Everything around a topic. The topic itself comes from app/content. */
export default function Lesson() {
  const place = findPlace(useLocation().pathname);
  // Only known topics use this layout, so this is for TypeScript.
  return place ? <LessonFrame place={place} /> : null;
}

function LessonFrame({ place }: { place: Place }) {
  const { path, learningPath, lesson, topic, number } = place;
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
        <Link to="/" className="flex min-h-11 items-center gap-3 px-2 text-[17px] font-extrabold">
          <Logo />
          Learn AI
        </Link>
        {/* Says which path this lesson belongs to, and leads back to its list. */}
        <Link to={`${learningPath.home}#path`} className="hidden min-h-11 items-center gap-3 px-1 text-quiet underline-offset-3 hover:underline md:flex">
          <span aria-hidden="true">/</span>
          {learningPath.title}
        </Link>
        <span className="mr-auto" />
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
            <Link to={`${learningPath.home}#path`} className="mb-3 flex min-h-11 items-center px-3 text-quiet underline-offset-3 hover:underline">
              All lessons in {learningPath.title}
            </Link>
            <p className="mb-4 px-3 text-lg leading-snug font-extrabold">{lesson.title}</p>
            <TopicList lesson={lesson} current={place} isPage />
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
          <PreviousAndNext place={place} />
          <ReadButton lessonId={lesson.id} />
        </main>
      </div>

      <Sheet ref={topicsSheet} title={lesson.title} from="side">
        <TopicList lesson={lesson} current={place} isPage onChoose={() => topicsSheet.current?.close()} />
      </Sheet>
    </>
  );
}

/** One button for the whole lesson, with a way back. */
function ReadButton({ lessonId }: { lessonId: string }) {
  const isRead = useProgress().read.includes(lessonId);
  return (
    <button type="button" aria-pressed={isRead} onClick={() => setRead(lessonId, !isRead)} className="button-line mt-8 gap-2.5">
      {isRead && <Icon name="tick" className="size-5" />}
      {isRead ? "Lesson read. Undo" : "Mark lesson as read"}
    </button>
  );
}

function PreviousAndNext({ place }: { place: Place }) {
  // The two learning paths are independent, so Previous and Next stay inside one.
  const inPath = places.filter((other) => other.learningPath === place.learningPath);
  const index = inPath.indexOf(place);
  const previous = inPath[index - 1];
  const next = inPath[index + 1];
  const name = (other: Place, word: string) => (other.lesson === place.lesson ? word : `${word} lesson: ${other.lesson.title}`);

  return (
    <nav aria-label="Previous and next topic" className="mt-14 grid gap-3 border-t border-line pt-8 sm:grid-cols-2">
      {previous && (
        <Link to={previous.path} className="page-link">
          <span className="text-base text-quiet">{name(previous, "Previous")}</span>
          {previous.topic.title}
        </Link>
      )}
      <Link to={next?.path ?? `${place.learningPath.home}#path`} className="page-link order-first sm:order-none sm:col-start-2 sm:text-right">
        <span className="text-base text-quiet">{next ? name(next, "Next") : "End of the last lesson"}</span>
        {next?.topic.title ?? "Back to the learning path"}
      </Link>
    </nav>
  );
}
