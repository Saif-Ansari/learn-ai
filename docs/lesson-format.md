# Lesson format

How every lesson is written. The goal is **real depth in easy words**. Make the words simple, never the subject.

## A lesson is a set of topics

A lesson covers one subject. Each topic teaches one part of it, and has a clear name.

- **The subject decides the length, not the clock.** A topic can take 1 minute or 10.
- **Never leave out something that matters to save time.** Give it more screens, or its own topic.
- A longer topic has several screens, with one idea on each. The reader moves on when ready and can stop anywhere.
- More than about ten topics means the lesson covers two subjects. Split it.
- Show how many topics there are, not minutes. Minutes can be added later, from real readers.

| Topic | What it does |
|---|---|
| **The question** | Opens with a real question a developer would ask |
| **The idea** | One or more topics. On each screen, one picture and about 80 words at most. Example first, then the technical name. |
| **Try it** | The playground. The reader predicts first, then sees the result. |
| **How it really works** | The true mechanism, one level deeper, in small parts |
| **In code** or **In a real app** | A short example that runs |
| **Common mistake** | One thing people often get wrong, and why |
| **Check yourself** | Two to four questions about understanding, not memory. Every answer explains why. |
| **Explain it in one minute** | A short spoken-style summary, the new terms, and the next lesson |

"Go deeper" is an optional, closed section for math, papers and edge cases. A lesson must make sense without it.

## Learn more

The last topic may end with **one to three** resources. The lesson must be complete without them.

- Each one says what it adds and what kind it is: docs, course, paper or tool.
- Use official docs, original papers and well-known courses. Prefer free ones.
- Link to them. Do not copy their text or pictures.
- If nothing adds real value, leave the section out.
- No videos for now. Later, a lesson may link to one when movement or a long explanation helps more than our own picture. Link to it, do not embed it: embedded players are heavy and can track readers.

"Sources" is separate: it lists what we checked the facts against.

## Writing rules

- Short sentences and everyday words. Explain a technical term in one line the first time, then use its real name.
- Use the real name in titles: "Attention", not "How AI pays attention to words".
- Write for a working developer. Examples come from software: builds, logs, requests, tasks. No childish examples.
- Never skip the part that makes the idea work. If a reader would ask "but how?", answer it.
- Say when something is simplified, and what the full version adds.
- Compare with something developers already know when the comparison is accurate.
- New terms per lesson: about five at most.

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
- [ ] "Needed first" is complete, and no topic uses something not yet explained.
- [ ] An experienced developer finds it correct, and a newcomer can explain the main idea.
- [ ] Every "Learn more" link opens and is still worth reading.
- [ ] It was tried on a real phone and by keyboard.
