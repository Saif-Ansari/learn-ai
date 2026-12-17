import { Link } from "react-router";
import { findTopic, topicPath } from "../curriculum";
import { useLastPlace } from "../progress";

/** Takes a returning reader back to the same topic. A first visit shows nothing. */
export function ContinueCard() {
  const place = useLastPlace();
  const found = findTopic(place?.lessonId, place?.topicId);
  if (!found) return null;

  const { lesson, topic, number } = found;
  return (
    <section
      aria-labelledby="continue-title"
      className="mt-7 flex flex-col gap-4 rounded-2xl bg-playground p-5 lg:mt-10 lg:flex-row lg:items-center lg:gap-8 lg:p-7"
    >
      <div className="space-y-1 lg:flex-1">
        <p className="text-quiet">Continue where you stopped</p>
        <h2 id="continue-title" className="text-[22px] leading-tight font-extrabold">
          {lesson.title}
        </h2>
      </div>
      <div className="space-y-2 lg:w-[300px]">
        <div className="flex gap-1" aria-hidden="true">
          {lesson.topics.map((t, i) => (
            <span key={t.id} className={`h-2 flex-1 rounded-[3px] ${i < number ? "bg-given" : "bg-line"}`} />
          ))}
        </div>
        <p className="text-quiet">
          Topic {number} of {lesson.topics.length}: {topic.title}
        </p>
      </div>
      <Link
        to={topicPath(lesson.id, topic.id)}
        className="flex min-h-[52px] items-center justify-center rounded-xl bg-ink px-6 text-lg font-semibold text-page"
      >
        Continue
      </Link>
    </section>
  );
}
