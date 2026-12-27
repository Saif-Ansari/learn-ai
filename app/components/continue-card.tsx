import { Link } from "react-router";
import { findPlace } from "../curriculum";
import { useProgress } from "../progress";

/** Takes a returning reader back to the same topic. A first visit shows nothing. */
export function ContinueCard() {
  const place = findPlace(useProgress().last);
  if (!place) return null;

  const { learningPath, lesson, topic, number, path } = place;
  return (
    <section
      aria-labelledby="continue-title"
      className="mt-7 flex flex-col gap-4 rounded-2xl bg-playground p-5 lg:mt-10 lg:flex-row lg:items-center lg:gap-8 lg:p-7"
    >
      <div className="space-y-1 lg:flex-1">
        <p className="text-quiet">Continue where you stopped, in {learningPath.title}</p>
        <h2 id="continue-title" className="text-[22px] leading-tight font-extrabold">
          {lesson.title}
        </h2>
        <p>
          Topic {number} of {lesson.topics.length}: {topic.title}
        </p>
      </div>
      <Link
        to={path} className="button-main"
      >
        Continue
      </Link>
    </section>
  );
}
