import type { Config } from "@react-router/dev/config";
import { readyLessons, topicPath } from "./app/curriculum";

export default {
  // No server: every page is turned into HTML when we build.
  ssr: false,
  prerender: ["/", ...readyLessons.flatMap((l) => l.topics.map((t) => topicPath(l.id, t.id)))],
} satisfies Config;
