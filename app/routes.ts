import { index, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("lessons/:lessonId/:topicId", "routes/topic.tsx"),
] satisfies RouteConfig;
