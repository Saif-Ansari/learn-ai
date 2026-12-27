# Requirements

## Who it is for

Any developer who wants to understand AI and add it to apps. Readers know basic programming. They do not need AI knowledge or advanced math. Some modules need other skills, and say so at the start.

**It works if** a reader can explain a lesson's main idea correctly in their own words, including how it works and not only what it is called.

## Words we use

| Word | Meaning |
|---|---|
| Module | A group of lessons on one subject |
| Lesson | A set of topics that teaches one subject |
| Topic | One named part of a lesson, on its own page |
| Playground | The interactive part of a lesson |
| Source | An official page or original paper that a lesson was checked against |

## Features

### Two paths
- **Understand and build AI** explains how an LLM works inside, then how to build one into an app.
- **AI-assisted engineering** teaches how to work well with coding agents, check what they write, and handle AI-assisted interviews.
- The paths are independent. No lesson is locked, and a reader can open any lesson in either path.
- Previous and Next stay inside one path.

### Home
- Says what the app is in one sentence, and offers the two paths as two equal cards.
- A returning reader sees "Continue" with the exact lesson and topic.

### Path page
- Each path has its own page with the same layout: what the path is, one clear button to start, and "Continue".
- Shows the whole learning path: modules, lessons, and what each module needs or what helps first.
- A lesson on the path shows how many topics it has, and opens to show their names. The reader can start from any of them.
- A lesson opens directly from the path. Lessons that are not ready say "Planned" and do not open.
- A returning reader sees "Continue" with the exact lesson and topic.

### Lesson
- A lesson is a set of named topics. Each topic is one page that scrolls. The full format is in [lesson-format.md](lesson-format.md).
- A list of all topics is beside the page on a laptop, and behind "Topics" on a phone. Previous and Next are at the bottom.
- Each topic has its own link and works with the browser's back button.
- The app remembers the last topic. The reader marks a lesson as read, and can undo it. Moving on never marks anything. All of this stays on that device.
- New terms are explained where they first appear, and listed in the last topic.
- The last topic may have "Learn more", with one to three good resources.
- Sources and a "last checked" date are at the end of each topic.

### Before you start
- If a module or lesson needs other knowledge, such as Python, HTTP or databases, it says so before the first topic.
- It separates **Needed** from **Helpful**, and links each item to an official guide or an earlier lesson.

### Playground
- It works with touch, mouse and keyboard.
- It starts with a good example already loaded. It is never empty.
- "Start again" returns it to the beginning.
- It always says what the reader is seeing: **Saved from a real model** (with the model name and date), **Runs in your browser**, or **Simplified example**. A made-up number is never shown as real.

### Code examples
- TypeScript and Python versions, one tap apart. The choice is remembered on the device.
- Every example is run before it is published.

### Reading anywhere
- A lesson that was opened once also works offline.
- The last lesson and reading choices are saved on that device only.

## Content rules

Easy words, real depth. Follow [lesson-format.md](lesson-format.md) for every lesson.

## Quality

| Area | Requirement |
|---|---|
| Devices | Phone first, from 360 px wide, then tablet and laptop. Nothing scrolls sideways except long code, inside its own box. |
| Accessibility | WCAG 2.2 AA. Full keyboard use, visible focus, screen reader labels. Color is never the only signal. |
| Motion | Respects the "reduce motion" setting. No information is lost without motion. |
| Speed | On a typical phone, the main content appears within 2.5 seconds. Each lesson loads only its own playground. |
| Privacy | No login, ads or trackers. Text typed in a playground stays in the browser. |
| Cost | Free hosting. No paid AI calls in the first version. |

## Live AI calls, later

Add them only when a lesson cannot teach its idea without one. Before that, all of these must exist:
- The API key stays on a server, never in the browser.
- A limit per visitor, and a daily limit for everyone.
- A hard spending limit with the AI provider.
- A saved example answer, shown when a limit is reached.

## Not in the first version

Accounts, scores, streaks, habit tracking, certificates, comments, a chatbot tutor, live AI calls, a backend, other languages.
