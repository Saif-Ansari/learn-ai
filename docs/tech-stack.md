# Tech stack

| Part | Choice | Why |
|---|---|---|
| Base | Vite, React 19, TypeScript, Tailwind 4 | Small, fast and well known |
| Pages | React Router, with every page turned into HTML when we build | Lessons open fast on a phone, and search engines can read them |
| Lessons | MDX | Lesson text stays easy to write, and a playground can sit inside it |
| Checks | TypeScript, oxlint, Vitest | Find mistakes before they reach a reader |
| Hosting | Vercel (planned) | Serves the built files. A small server function can be added later for live AI calls |

**Why not Next.js?** Its main strength is running code on a server, and the first version has no server.

## Rules

- **Fixed IDs.** Every lesson and topic has an ID that never changes, even if its title does. Saved progress depends on it.
- **One place for progress.** All code that reads or saves progress lives in `app/progress.ts`, so an account could be added later without touching the lessons.
- **Colors come from `app/app.css`.** Components use names such as `bg-given` and `bg-written`, never hex values.
- **First render must match.** Pages are first rendered at build time, where there is no browser. Read `window` or saved progress only after the page has loaded.

## Where things are

| Place | What is in it |
|---|---|
| `app/curriculum.ts` | Every module, lesson and topic. Home and the build both read it |
| `app/progress.ts` | Saved progress |
| `app/routes` | One file for each page |
| `app/components` | Shared parts and playgrounds |
| `app/content` | Lessons, written in MDX |
