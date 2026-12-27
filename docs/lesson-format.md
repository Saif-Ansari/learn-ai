# Lesson format

How every lesson is written. The goal is **real depth in easy words**. Make the words simple, never the subject.

## A lesson is a set of topics

A lesson covers one subject. Each topic teaches one part of it, has a clear name, and is **one page that scrolls**, like a page of good documentation.

- **The subject decides the length, not the clock.** Most topics need 600 to 1,500 words, plus pictures and something to try.
- **Never leave out something that matters to save space.**
- Headings split a topic into parts, with one idea in each.
- More than about ten topics means the lesson covers two subjects. Split it.
- Show how many topics there are, not minutes. The exception is the AI-assisted engineering path: each of its lessons is planned as one session of 30 to 45 minutes, so the path also shows "about N min".

Every topic that teaches something answers these questions:

1. What problem does this solve?
2. How does it really work, one level deeper than the name?
3. What does it look like in practice? Use a real example, code that runs, or a playground with real data.
4. Where does it fail, and what do people often get wrong?
5. When should I use it, and when not?

A lesson ends with **Try it**, **Check yourself** (four to six questions, where every answer explains why) and **Explain it in one minute** (a summary in spoken style, the new words, and what comes next).

## Lessons in the AI-assisted engineering path

These lessons teach a way of working, so they add practice to the format above.

- The first topic is a real situation from a developer's day, not a definition.
- Topics that teach show a **weak** message and an **improved** one, with why the second works better and where it still fails.
- After **Try it** comes **Apply it**: a task the reader does in their own project, with questions to judge the result themselves.
- **Check yourself** is followed by two or three **interview questions**, each with notes on what a strong answer covers.
- The last topic is **Revise**: the summary, practical takeaways, the new words and what comes next.
- Model behavior is never written as certain. A habit makes a result more likely, and the reader still checks.
- Examples are fictional. Nothing comes from a private or employer project.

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

## Mistakes we made before

The 2026-12-18 review of Module 1 found the same kinds of mistakes in every lesson. Check for each one while writing, not only at the end.

**Words**
- **A term used before it is explained.** Examples: "hidden layer" one topic before layers, "sparsity" never defined, "accuracy" used but never named. Before using a word, check that this lesson or an earlier one explained it.
- **A bold term missing from the word list.** When you bold a word, add it to the last topic's list at the same time.
- **A skipped step.** Examples: a slope formula with no reason, a logarithm with no "why", "it multiplies" never said before "the log turns multiplying into adding". If a reader would ask "but why?", answer it in one or two plain lines.
- **A vague pointer.** Write "a later lesson about transformers", not "Module 2". Write "(Lesson 3)" when you mention something taught later.

**Claims**
- **Words like "always", "never", "cannot", "completely" or "the worst".** Each one was wrong at least once. Use one only after checking it against the data. Otherwise write "usually", "in our runs" or "for settings that train well".
- **A number not checked against the data or the code.** Examples: "three of each kind" when the counts were 1 to 5, "19 tokens" when there were 20, "after three tokens" when it was four. Count it or run it. Never write a number from memory.
- **Noise read as a result.** One wobbling accuracy number is not overfitting. Look at the smooth measure (the loss), and say honestly when a run shows nothing clear.
- **A hidden trade-off.** When something improves, also say what it costs. Example: more data caught more spam but also blocked more good messages.
- **An example that does not show the claim.** "One neuron cannot do AND" was false, because it can; XOR is the real case. Check that the example really proves the point.
- **Out-of-date facts about products and APIs.** Example: "an API call never remembers anything", when providers now offer optional memory and tools. Check the official docs on the day you write, and date the Sources.
- **Missing history.** Do not jump from one famous date to another. Name the step in between (for example, recurrent networks and attention before the transformer), with correct names and dates.
- **Too-sure statements about how models think.** Say what is known. Example: "no stored draft", not "no plan at all".

**Data**
- **Test data used to choose something.** The word list was built from all messages, sizes were compared on the test set, and the best random network was graded on the same digits that picked it. Choose everything (words, sizes, settings, winners) with training or validation data only. If a number is flattering for this reason, say so.

**Playgrounds and code**
- **A playground that does not match the text.** The guessing game could not offer the right answer, and a hidden third neuron was never mentioned. Read the playground code, and describe every fixed value the reader cannot see.
- **An exercise with no visible result.** Run every exercise you suggest. Check that its hint also works at the edges (the first item, an empty list).

**Quizzes**
- **A wrong answer that might be right, or a false premise in an option.** Every wrong answer must be clearly wrong in the question's own story. Two wrong answers must not test the same idea.

**Across lessons**
- **A word that means something different in another lesson.** Example: "parameter, weight" listed as the same thing, when a bias is a parameter but not a weight. Check the word lists of earlier lessons.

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
- [ ] It was checked against "Mistakes we made before".
- [ ] A separate reviewer, not the writer, read the whole lesson as a newcomer and as an expert. Every finding was fixed, and every changed number was measured again.
- [ ] It was tried on a real phone and by keyboard.
