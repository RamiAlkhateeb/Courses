# Plan: Investing as reading lessons

Turn Investing Fundamentals from card lessons into reading lessons (`format: 'reading'`), the format of Digital Marketing
and Economics for Decision Makers.

**Decision taken:** keep every lesson. No lesson, section or question id changes, so nobody loses a ✓ mark, a review
date or a badge, and no progress migration is needed. Not started yet; this file is the plan.

## Where Investing is today
- 6 units and 39 lessons: 33 text lessons plus one practice lesson per unit (hidden while `SIMULATOR_ON` is off).
- 82 questions; every lesson already has 2–3.
- Text lessons are 160–345 English words each. Each has:
  - an activity: `predict`, `choice`, `sort` or `myth`;
  - a diagram;
  - often a box or table;
  - a `keyIdea`.
- Every unit is one story with Noor and Karim.
- The course book (`investing/book/ch1–ch6` and `appendix`) holds the longer text, about 1,000–1,200 words per chapter
  per language. It covers about a third of what the new lessons need; the rest is new writing in the same voice.

## Target shape (per lesson)
Follow `tests/reading-lessons.test.ts` and the Digital Marketing / Economics files.
- **Length:** 500–900 words per language. The test allows 450–1,600; 33 short lessons stay short, which is fine for a
  first course.
- **Opens and closes:** `objectives` first and `takeaways` last.
- **Checks:** 2–4 quick checks where a part ends, never first, and no run over 900 words without one. Reuse the
  lesson's existing questions. Add a new id (the next free `inv?-qNNN`) only where a part needs a check.
- **Examples:** real data and named, real events, described from public facts. Figures are labelled as illustrations
  and keep the not-financial-advice line in the course `notice`. No product recommendations.
- **Keep:**
  - the diagrams;
  - the tables;
  - `formula` blocks;
  - `compoundCalculator`, which works on the reading path; check it at 320px.
- **Drop:**
  - Noor and Karim, the guide and the hooks;
  - the activities. Where an activity taught something, turn it into an un-scored "Try it" `box`, as in Digital
    Marketing unit 3.
- **Change:** `keyIdea` becomes a `box('keypoint', …)` just before the takeaways.

## Code changes
1. **Practice flag:** `readingLessons(mod)` in `src/domain/lessons.ts` must honour `practice`, as the card path does, so
   practice sections stay out of the path while `SIMULATOR_ON` is off. With the simulator on, a practice section
   stays its own short lesson. `readTo` already stops at a practice step, so `PracticeBlock` works on the reading page.
2. **Test exemption:** `tests/reading-lessons.test.ts` skips practice sections; their task replaces the word count.
3. **Resume:** a `lessonRun:v1` saved mid-way through an old card lesson points at a step index that no longer exists.
   Clamp it to the new step count, or drop it when the lesson's format changed. Add a unit test.
4. **Free lessons:** with `FREE_LESSONS = 5`, a guest reads about 3,500 words before the gate. Keep 5, or move to 3;
   this is the owner's call.
5. **Share slides:** `shareSlides` and `carouselPost` already handle reading lessons (Digital Marketing). Re-check
   `social/posts/investing/*.json` hooks against the new text, and re-run `tests/share.test.ts`; sentences must stay
   ≤300 characters.
6. **Docs:**
   - `CLAUDE.md`: the Noor-and-Karim convention moves to Personal Finance only, and the reading-courses line lists
     Investing;
   - `.claude/skills/lesson-cards`: Investing examples are replaced by Personal Finance ones;
   - `docs/PLAN.md`.

## Tests that rely on Investing card lessons
These must keep testing card lessons, because Personal Finance (a draft) is still written as cards:
- `e2e/activities.spec.ts`
- `e2e/smoke.spec.ts` (the lesson flow)
- `e2e/daily.spec.ts` (resume)
- `e2e/rewards.spec.ts`
- `e2e/laptop.spec.ts` (the one-page lesson)
- `e2e/review-fixes.spec.ts`
- `e2e/features.spec.ts`
- `e2e/share.spec.ts`
- `e2e/studio.spec.ts`
- `e2e/theme.spec.ts`
- `tests/lesson-cards.test.ts`
- the practice specs

Plan:
- Give the Playwright build a flag (for example `VITE_DRAFTS=1`, test builds only) that lets a production build open
  `DRAFT_COURSE_IDS` by URL.
- Point the card-lesson specs at Personal Finance lessons.
- Point the Investing-specific specs at the new reading lessons, as in `e2e/reading.spec.ts`.
- The practice specs keep Investing; practice lessons stay card-style.

## Order of work
All on one branch, switched once, so learners never see a half-converted course:
1. Code changes 1–3, with their tests, while Investing is still card-style.
2. Rewrite unit by unit (basics → plan). Each unit is one commit with its word counts and checks green under a
   temporary `format: 'reading'`.
3. Switch `format: 'reading'` on the course, move the e2e specs, and update docs and the skill.
4. Full checks:
   - lint, `tsc -b`, vitest;
   - the whole Playwright suite (both builds);
   - `check:bundle`;
   - screenshots of one lesson per unit, EN and AR, phone and laptop, light and dark.
5. One PR with a section per unit, so the owner can review the text unit by unit.

## Effort
About 33 × 600 words × 2 languages ≈ 40,000 words, about half of it new. Roughly the size of Digital Marketing and
Economics together: plan on six working sessions, one per unit, plus one for the code and test moves.
