import mdx from "@mdx-js/rollup";
import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [
    tailwindcss(),
    // Turns .mdx files into React components, so it must run before React Router.
    mdx(),
    // Tests render components directly and do not need the router's build.
    !process.env.VITEST && reactRouter(),
  ],
  server: { port: 5174, strictPort: true },
  test: {
    environment: "jsdom",
    include: ["app/**/*.test.{ts,tsx}"],
  },
});
