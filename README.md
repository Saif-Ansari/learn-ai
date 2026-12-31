# Learn AI

**Understand AI from the inside out, then build with it.**

A free, interactive web app that teaches developers how AI works and how to use it in real apps.
You learn by playing with things. Basic programming is enough to start.

**Status (2026-12-30):** Home, the two path pages and the lesson pages are built. In the first path, Module 1 (lessons 1 to 4) is written. In the second path, AI-assisted engineering, lessons 1 and 2 are written.

| Doc | What is in it |
|---|---|
| [Requirements](docs/requirements.md) | Who it is for, what it does, and the rules |
| [Curriculum](docs/curriculum.md) | Modules, lessons and sources |
| [Lesson format](docs/lesson-format.md) | How every lesson is written |
| [Design](docs/design.md) | Look, layout and motion |
| [Tech stack](docs/tech-stack.md) | What it is built with, and why |
| [Build plan](docs/build-plan.md) | The steps, in order |

## Run it

Needs Node 22.22 or newer.

```sh
npm install
npm run dev      # http://localhost:5174
npm test
npm run lint
npm run build    # checks types, then writes the site to build/client
npm run preview  # built site at http://localhost:4174
```

## Put it online

The site is static files, so it needs no server. `vercel.json` holds the settings.

1. On vercel.com, choose **Add New → Project** and import this GitHub repository.
2. Keep the settings Vercel reads from `vercel.json`, and choose **Deploy**.
3. Open the address it gives, and try a lesson and a wrong link such as `/nothing`. The wrong link should show "Page not found".

After that, every push to `main` puts the new version online.
