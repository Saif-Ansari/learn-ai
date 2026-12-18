import type { Config } from "@react-router/dev/config";

export default {
  // No server: every page in app/routes.ts is turned into HTML when we build.
  ssr: false,
  // Every page from app/routes.ts, plus /404, which the host serves for unknown links.
  async prerender({ getStaticPaths }) {
    return [...getStaticPaths(), "/404"];
  },
} satisfies Config;
