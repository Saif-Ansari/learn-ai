# Design

**Status:** approved. Home is built. The screens are on the design canvas. Their source is [`design/canvas`](../design/canvas), drawn by `build.py`.

## The idea: show the tokens

Models read and write tokens. So the design shows text as tokens wherever it helps: in playgrounds, diagrams, small pictures in the learning path, and the logo. Everything around them stays calm.

## How a lesson works

- A topic is one calm page with a comfortable line length, like good documentation.
- Pictures and playgrounds sit between the paragraphs, where the text needs them.
- Laptop: the topic list stays on the left. Phone: "Topics" opens the same list.
- Topics are numbered, and the current one is marked. There are no checkboxes. One button marks the whole lesson as read, with Undo.
- Previous and Next, with the topic names, are at the bottom.

## Color has a meaning

| Color | Always means |
|---|---|
| Blue | What you give the model |
| Orange | What the model writes |
| Grey, faded | What the model can no longer see |

| Use | Light | Dark |
|---|---|---|
| Page | `#ffffff` | `#22272e` |
| Playground background | `#f3f5f8` | `#2d333b` |
| Home header | `#0969da` | `#1c2128` |
| Text | `#1f2328` | `#d5dde5` |
| Quiet text | `#59636e` | `#9da7b3` |
| Blue pieces | `#0969da` | `#6cb6ff` |
| Orange pieces | `#fb8f44` | `#f69d50` |

The neutral greys follow GitHub's light and dimmed dark themes, which are made for long reading. The dark theme is grey and not navy, and its header is darker than the page instead of blue.

- The rest of the page is calm: a plain background and dark text.
- A label, shape or position always repeats the meaning, so color is never the only signal.
- The theme follows the device setting. A button at the top switches it, and the choice is saved on that device.

## Type

Atkinson Hyperlegible Next, made to be easy to read. Weight 800 for titles, 400 to 600 for everything else. Serve it from the app, not from Google.

## Layout

| Screen | Layout |
|---|---|
| Phone, from 360 px | One column. |
| Tablet | The same, with more space. |
| Laptop | Topic list on the left, the page beside it. |

- Touch targets are at least 44 px.
- Text is at least 16 px, with about 60 to 70 characters per line on large screens.
- Show one main action at a time.

## Motion

- Motion shows what changed: a token arriving, a choice being made, an old message leaving.
- Nothing moves only for decoration.
- The reader controls the pace, with a step button and not only "play".
- With "reduce motion" on, changes appear at once.

## Words on screen

- Buttons say what they do: "Add tests", "Start again".
- Wrong quiz answers explain. They never blame.

## Avoid

Robots, glowing brains, purple gradients, chat screens as the main layout, walls of cards, and badges or streaks.

## Drawn so far

- Home: laptop and phone
- Lesson topics: question, idea, term meaning, try it, code, check yourself, summary
- Attention topic, to prove the format works for a harder topic
- "All topics" list
- Tablet
- Dark theme for five screens, as a reference for the rest

## Changed while building

- The logo has the name "Learn AI" beside it.
- The main button says "Start lesson 1", because that is where it goes.
- The whole lesson row opens and closes its topics, not only the small arrow. It is easier to tap. Lesson 1 starts open.
- "Free, with no login" is gone from the header. Nothing on the page suggests otherwise.
- Every lesson screen has the theme button too.
- Home is now only a chooser for the two paths. Each path has its own page with the same layout: title, start button, picture, "Continue" and the lesson list.
- The header links to both paths and marks the current one. A lesson's header names its path.
- The first dark theme was navy and tiring to read. It was replaced by the grey one in the table above (2026-12-28).
- Lessons first had one small screen for each idea, with a progress bar. The content was too thin and the bar did not help, so a topic is now one page. The lesson screens on the canvas are the old version.
