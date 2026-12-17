# Lesson format

How every lesson is written. The goal is **real depth in easy words**. Make the words simple, never the subject.

## A lesson is a set of topics

A lesson covers one subject. Each topic teaches one part of it, has a clear name, and is **one page that scrolls**, like a page of good documentation.

- **The subject decides the length, not the clock.** Most topics need 600 to 1,500 words, plus pictures and something to try.
- **Never leave out something that matters to save space.**
- Headings split a topic into parts, with one idea in each.
- More than about ten topics means the lesson covers two subjects. Split it.
- Show how many topics there are, not minutes.

Every topic that teaches something answers these questions:

1. What problem does this solve?
2. How does it really work, one level deeper than the name?
3. What does it look like in practice? Use a real example, code that runs, or a playground with real data.
4. Where does it fail, and what do people often get wrong?
5. When should I use it, and when not?

A lesson ends with **Try it**, **Check yourself** (four to six questions, where every answer explains why) and **Explain it in one minute** (a summary in spoken style, the new words, and what comes next).

"Go deeper" is an optional, closed section for math, papers and edge cases. A lesson must make sense without it.

## Learn more

The last topic may end with **one to three** resources. The lesson must be complete without them.

- Each one says what it adds and what kind it is: docs, course, paper or tool.
- Use official docs, original papers and well-known courses. Prefer free ones.
- Link to them. Do not copy their text or pictures.
- If nothing adds real value, leave the section out.
- No videos for now. Later, a lesson may link to one when movement or a long explanation helps more than our own picture. Link to it, do not embed it: embedded players are heavy and can track readers.

"Sources" is separate: it closes each topic and lists what we checked the facts against, with the date.

## Writing rules

- Short sentences and everyday words. Explain a technical term in one line the first time, then use its real name.
- Use the real name in titles: "Attention", not "How AI pays attention to words".
- Write for a working developer. Examples come from software: builds, logs, requests, tasks. No childish examples.
- Never skip the part that makes the idea work. If a reader would ask "but how?", answer it.
- Say when something is simplified, and what the full version adds.
- Compare with something developers already know when the comparison is accurate.
- Explain every new term where it first appears, in bold. List them all in the last topic.

## Good and bad

| | Example |
|---|---|
| Too thin | "AI guesses the next word, like your phone." |
| Too hard | "The model parameterizes a categorical distribution over the vocabulary conditioned on the prefix." |
| Right | "A language model gives every token in its vocabulary a chance of coming next. All the chances add up to 100%. Then one token is picked." |

## Before a lesson is published

- [ ] The topic list was agreed first, and nothing important is missing.
- [ ] Every fact was checked against an official source or original paper. Links and the date are shown.
- [ ] Every code example was run.
- [ ] Every playground says whether its result is real, calculated in the browser, or simplified.
- [ ] Every topic answers the five questions above.
- [ ] In "Check yourself", the right answer is not always in the same position.
- [ ] "Needed first" is complete, and no topic uses something not yet explained.
- [ ] An experienced developer finds it correct, and a newcomer can explain the main idea.
- [ ] Every "Learn more" link opens and is still worth reading.
- [ ] It was tried on a real phone and by keyboard.
