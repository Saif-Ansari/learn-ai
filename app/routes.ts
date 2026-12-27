import { index, layout, route, type RouteConfig } from "@react-router/dev/routes";
import { places } from "./curriculum";

// Every topic is its own page, so a reader downloads only the topic they open.
const topics = places.map(({ path, lesson, topic }) => route(path, `content/${lesson.id}/${topic.id}.mdx`));

export default [
  index("routes/home.tsx"),
  route("understand", "routes/understand.tsx"),
  route("engineering", "routes/engineering.tsx"),
  layout("routes/lesson.tsx", topics),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
