# Tech stack

| Part | Choice | Why |
|---|---|---|
| Base | Vite, React 19, TypeScript, Tailwind 4 | Small, fast and well known |
| Pages | React Router, with every page turned into HTML when we build | Lessons open fast on a phone, and search engines can read them |
| Lessons | MDX | Lesson text stays easy to write, and a playground can sit inside it |
| Code colors | Shiki, when we build | The reader downloads no highlighter |
| Checks | TypeScript, oxlint, Vitest | Find mistakes before they reach a reader |
| Hosting | Vercel | Serves the built files from `build/client`, set in `vercel.json`. A small server function can be added later for live AI calls |

**Why not Next.js?** Its main strength is running code on a server, and the first version has no server.

## Rules

- **Fixed IDs.** Every lesson and topic has an ID that never changes, even if its title does. Saved progress depends on it.
- **One place for progress.** All code that reads or saves progress lives in `app/progress.ts`, so an account could be added later without touching the lessons.
- **Colors come from `app/app.css`.** Components use names such as `bg-given` and `bg-written`, never hex values.
- **First render must match.** Pages are first rendered at build time, where there is no browser. Read `window` or saved progress only after the page has loaded.

## Unknown links

`app/routes/not-found.tsx` catches every link that has no page. The build saves it once as `build/client/404.html`, and Vercel serves that file, with status 404, for any address it does not have. The browser then finds the same route, so the page matches the HTML it received.

## Where things are

| Place | What is in it |
|---|---|
| `app/curriculum.ts` | Every module, lesson and topic. Home and the build both read it |
| `app/progress.ts` | Saved progress |
| `app/routes` | One file for each page |
| `app/components` | Shared parts and playgrounds |
| `app/content` | Lessons, written in MDX: `<lesson>/<topic>.mdx` |

## Add a topic

1. Add its ID and title to `app/curriculum.ts`.
2. Write the page in `app/content/<lesson>/<topic>.mdx`. A test fails if one of the two is missing.
3. Put pictures and playgrounds in `parts`, next to it.
4. Close with `<Sources>`.

Code examples go inside `<CodeTabs>`: TypeScript, then Python, then the output. A test runs both and compares the results with the output, so it needs `node` and `python3`.

## Data

`public/data/sms.json` is made by `scripts/build-sms-data.ts` from the SMS Spam Collection (CC BY 4.0). The script explains what was removed, and why.

`public/data/digits.json` is made by `scripts/build-digits-data.ts` from handwritten digits (CC BY 4.0). It holds the test digits and the networks we trained. The same script writes `public/data/digits-training.txt`, which lesson 3 trains on in the browser (`app/digits/training.ts`). The network itself is in `app/digits/network.ts`, with no library.

`public/data/book.txt` is made by `scripts/build-book-data.ts` from The Adventures of Sherlock Holmes (public domain). The next-token chances in lesson 4 come from GPT-2 small, calculated once and saved in `app/content/next-token/parts/gpt2.ts`.
