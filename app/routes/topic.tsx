import { useEffect } from "react";
import { Link } from "react-router";
import { findTopic } from "../curriculum";
import { savePlace } from "../progress";
import type { Route } from "./+types/topic";

/** Temporary page, so links from Home work. The lesson screens replace it in the next step. */
export default function TopicPage({ params: { lessonId, topicId } }: Route.ComponentProps) {
  const found = findTopic(lessonId, topicId);
  const exists = found !== undefined;

  useEffect(() => {
    if (exists) savePlace({ lessonId, topicId });
  }, [exists, lessonId, topicId]);

  return (
    <main className="page-width space-y-5 py-12 text-lg">
      <title>{`${found?.topic.title ?? "Page not found"} | Learn AI`}</title>
      {found && (
        <p className="text-quiet">
          {found.lesson.title}, topic {found.number} of {found.lesson.topics.length}
        </p>
      )}
      <h1 className="text-4xl font-extrabold tracking-tight">{found?.topic.title ?? "Page not found"}</h1>
      <p>{found ? "This topic is being written." : "This lesson or topic does not exist."}</p>
      <Link to="/" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
        Back to the learning path
      </Link>
    </main>
  );
}
