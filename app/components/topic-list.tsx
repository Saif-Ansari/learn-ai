import { Link } from "react-router";
import { topicPath, type Place, type ReadyLesson } from "../curriculum";

type Props = {
  lesson: ReadyLesson;
  /** The open topic, or on Home the last opened one. */
  current?: Place;
  /** True inside a lesson, where the current topic is the page itself. */
  isPage?: boolean;
  onChoose?: () => void;
};

/** The numbered topics of a lesson, with the current one marked. */
export function TopicList({ lesson, current, isPage = false, onChoose }: Props) {
  return (
    <ol className="space-y-0.5">
      {lesson.topics.map((topic, i) => {
        const path = topicPath(lesson.id, topic.id);
        const isHere = current?.path === path;
        return (
          <li key={topic.id}>
            <Link
              to={path}
              onClick={onChoose}
              aria-current={isHere ? (isPage ? "page" : "location") : undefined}
              className="flex min-h-12 items-center gap-3.5 rounded-[10px] px-3 py-2 text-[17px] leading-snug hover:bg-playground aria-[current]:bg-playground aria-[current]:font-semibold aria-[current]:shadow-[inset_4px_0_var(--color-given)]"
            >
              <span className="w-6 shrink-0 text-base text-quiet tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex-1">{topic.title}</span>
              {isHere && !isPage && <span className="shrink-0 text-base">Last opened</span>}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
