import type { Config } from "@react-router/dev/config";

export default {
  // No server: every page is turned into HTML when we build.
  ssr: false,
  prerender: true,
} satisfies Config;
