import mdx from "@mdx-js/rollup";
import { reactRouter } from "@react-router/dev/vite";
import remarkGfm from "remark-gfm";
import rehypeShiki from "@shikijs/rehype";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: { alias: { "~": import.meta.dirname + "/app" } },
  plugins: [
    tailwindcss(),
    // Turns .mdx files into React components, so it must run before React Router.
    // Code is colored here, when we build, so the reader downloads no highlighter.
    mdx({
      // Adds tables to Markdown.
      remarkPlugins: [remarkGfm],
      rehypePlugins: [
        [
          rehypeShiki,
          {
            themes: { light: "github-light-high-contrast", dark: "github-dark-high-contrast" },
            defaultColor: "light-dark()",
            langs: ["ts", "python", "text"],
          },
        ],
      ],
    }),
    // Tests render components directly and do not need the router's build.
    !process.env.VITEST && reactRouter(),
  ],
  server: { port: 5174, strictPort: true },
  test: {
    environment: "jsdom",
    include: ["app/**/*.test.{ts,tsx}"],
  },
});
