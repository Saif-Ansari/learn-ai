import { Link } from "react-router";
import { findPlace, topicPath, type Place, type ReadyLesson } from "../curriculum";
import { setFinished, useProgress } from "../progress";
import { Icon } from "./icons";

type Props = {
  lesson: ReadyLesson;
  /** The open topic. Home leaves it out, and then the last opened topic is used. */
  current?: Place;
  onChoose?: () => void;
};

/** The topics of a lesson. The reader ticks the finished ones, and can untick them. */
export function TopicList({ lesson, current, onChoose }: Props) {
  const { last, finished } = useProgress();
  const here = current ?? findPlace(last);

  return (
    <ol className="space-y-0.5">
      {lesson.topics.map((topic) => {
        const path = topicPath(lesson.id, topic.id);
        const isHere = here?.path === path;
        return (
          <li key={topic.id} className={`flex items-center rounded-[10px] hover:bg-playground ${isHere ? "bg-playground" : ""}`}>
            <label className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-lg has-focus-visible:outline-3 has-focus-visible:outline-given">
              <input
                type="checkbox"
                className="peer sr-only"
                aria-label={`Finished: ${topic.title}`}
                checked={finished.includes(path)}
                onChange={(e) => setFinished(path, e.target.checked)}
              />
              <span className="flex size-6 items-center justify-center rounded-md border-2 border-quiet text-transparent peer-checked:border-given peer-checked:bg-given peer-checked:text-on-given">
                <Icon name="tick" className="size-4" />
              </span>
            </label>
            <Link
              to={path}
              onClick={onChoose}
              aria-current={!isHere ? undefined : current ? "page" : "step"}
              className={`flex min-h-12 flex-1 items-center gap-3 py-1 pr-3 pl-1 text-[17px] leading-snug ${isHere ? "font-semibold" : ""}`}
            >
              <span className="flex-1">{topic.title}</span>
              {isHere && !current && <span className="shrink-0 text-base">Last opened</span>}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
