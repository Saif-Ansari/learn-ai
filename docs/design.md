# Design

**Status:** approved. Home is built. The screens are on the design canvas. Their source is [`design/canvas`](../design/canvas), drawn by `build.py`.

## The idea: show the tokens

Models read and write tokens. So the design shows text as tokens wherever it helps: in playgrounds, diagrams, small pictures in the learning path, and the logo. Everything around them stays calm.

## How a lesson works

- One idea on each screen, with one clear button to go on. The lesson is never a long page.
- The reader predicts first, then sees the answer.
- The picture explains, and the text beside it is short.
- Progress, "All topics" and "Close" are always in the same place.
- Closing a lesson loses nothing. Home shows "Continue" at the same place.
- A dotted underline marks a term. Tapping it opens its meaning over the same screen.

## Color has a meaning

| Color | Always means |
|---|---|
| Blue | What you give the model |
| Orange | What the model writes |
| Grey, faded | What the model can no longer see |

| Use | Light | Dark |
|---|---|---|
| Page | `#ffffff` | `#121730` |
| Playground background | `#eaeefa` | `#1b2244` |
| Home header | `#2a4bdc` | `#2339ad` |
| Text | `#141c42` | `#f0f2fb` |
| Quiet text | `#525b80` | `#b0b8d8` |
| Blue pieces | `#2a4bdc` | `#8ea4ff` |
| Orange pieces | `#ff9348` | `#ff9d59` |

- The rest of the page is calm: a plain background and dark text.
- A label, shape or position always repeats the meaning, so color is never the only signal.
- The theme follows the device setting. A button at the top switches it, and the choice is saved on that device.

## Type

Atkinson Hyperlegible Next, made to be easy to read. Weight 800 for titles, 400 to 600 for everything else. Serve it from the app, not from Google.

## Layout

| Screen | Layout |
|---|---|
| Phone, from 360 px | One column. The picture comes first. "Continue" stays at the bottom, near the thumb. |
| Tablet | The same, with more space and larger tokens. |
| Laptop | Text on the left, picture on the right. Progress and buttons along the bottom. |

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
