# Build plan

One step at a time. Each step ends with something to look at and a yes before the next one starts.

- [x] **1. Docs.** Requirements, curriculum and design direction agreed.
- [x] **2. Draw the app.** Home and lesson screens for phone, tablet and laptop, with colors and fonts.
- [x] **3. Name and tech stack.** Chosen, with the reasons written down.
  - [x] Name: **Learn AI**. It is simple and covers both parts of the curriculum. Planned address: `learn-ai-inside-out.vercel.app`, because the shorter ones are taken.
  - [x] Tech stack: see [tech-stack.md](tech-stack.md). The empty project is set up.
- [ ] **4. Build Home and lesson 1.** Home shows the full curriculum. Only lesson 1 is written in full, and everything else says "Planned".
  - [x] Home, with the full curriculum and "Continue".
  - [x] Lesson pages: topic list, Previous and Next, "Mark lesson as read".
  - [x] Lesson 1, all 8 topics.

  *Done when:* it works on a real phone, tablet and laptop, and by keyboard.
- [ ] **5. Try it.** The owner reads it, and one more person uses it once without help, after it is online. Fix what confused them.
- [ ] **6. Put it online.** Lessons not written yet stay "Planned" and can be added after launch.
  - [x] A real "Page not found" page, served with status 404 and with no React warning.
  - [x] Vercel settings in `vercel.json`, and the steps in the README.
  - [x] Connect the repository on Vercel and check the live site. Live at https://learn-ai-sandy-three.vercel.app (2026-12-19).
- [ ] **7. Lessons 2, 3 and 4.** One at a time: draw, build, check.
  - [x] Lesson 2, all 10 topics.
  - [x] Lesson 3, all 10 topics.
  - [x] Lesson 4, all 9 topics.
  - [x] All four lessons reviewed once (2026-12-18). What the review found is now in "Mistakes we made before" in [lesson-format.md](lesson-format.md).
- [ ] **8. Review Module 1.** Decide whether to continue, and what to change, before planning Module 2.
- [ ] **9. Second path: AI-assisted engineering.** Independent of the first path. Lessons are listed in [curriculum.md](curriculum.md).
  - [x] Home as a chooser, and one page for each path.
  - [x] Lesson 1, all 9 topics.
  - [x] Lesson 1 reviewed once by a separate reviewer (2026-12-28). Tool claims were checked again against the official pages on the same day.
  - [x] Lesson 2, all 8 topics. Reviewed once by a separate reviewer (2026-12-30), and tool claims were checked against the official pages on the same day.
  - [x] Lesson 3, all 9 topics. Reviewed once by a separate reviewer (2026-12-31), and tool claims were checked against the official pages on the same day.
  - [x] Lesson 4, all 9 topics. Reviewed once by a separate reviewer (2027-01-01), and tool claims were checked against the official pages on the same day.
  - [ ] Lessons 5 to 18, one at a time.
