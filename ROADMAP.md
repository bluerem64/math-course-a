# Mathwise roadmap

## Completed

- Step-by-step answer menus fit narrow screens, and automatically focused answers and feedback leave room for the keyboard focus outline.
- Step-by-step activities return keyboard focus to the answer when it needs correction and move focus to the next step after a correct answer.
- Academy numeric assessments accept equivalent numbers, fractions, and closed arithmetic. Format feedback keeps malformed entries editable before grading. Grouped mixed fractions such as `1,000½` are supported.
- All Academy units, lessons, practice tests, and unit exams are open in any order. Passing every unit exam still unlocks the final.
- The Academy course dashboard and locked final page show how many unit exams have passed and link directly to the remaining exams.
- Practice and exam attempts avoid repeated question prompts. Finals draw a balanced share of questions from every unit.
- The Precalculus trigonometric identities unit has question variants for quadrant signs, double angles, and solutions on an interval.
- Academy numeric questions with non-terminating answers (23 in Geometry units 6, 9, and 10 and Precalculus unit 5) now state "exact fraction or a decimal rounded to 4 places", accept both forms, and show the exact value in the answer and worked steps. Run `node --test tests/*.test.cjs` (the bare `tests/` directory form fails on Node 22).
- Automated assessment tests cover every unit and final, bounded sampling for fixed generators, and the new trigonometry answers. Run them locally with `node --test tests/assessment-questions.test.cjs`.

- Questions that ask for an exact fraction or a decimal rounded to four places also give that guidance beside the answer field and when an entry cannot be graded.

## Upcoming

1. Audit the remaining question generators for invalid values and distractors. Consider question-specific grading for units and algebraic expressions with variables. Tailor lesson hints to individual questions where the existing shared hints are too general.
2. Verify existing video links and embed availability lesson by lesson. Preserve useful Mathwise selections and add alternatives where they support a distinct explanation.
3. Expand the four existing courses with common mistakes, worked applications, and interactive diagrams. Split course content into unit files as each course is revised.
4. Improve course navigation, keyboard and screen-reader support, and responsive layouts. Add browser checks for progress, assessment submission, and certificates.
5. Add concept mastery, bookmarks, and a targeted review queue. Label certificates as Mathwise completion certificates.
6. Consider additional courses after the four existing courses meet the curriculum and reliability goals.

## Website design

- The GitHub Pages homepage uses the Axis Academy design and curriculum, with Mathwise as the sole video source. The existing Mathwise study routes are available through `mathwise.html`.
- The Academy lesson player loads Mathwise videos on demand. Closing a video removes the player and returns keyboard focus to Play video. The direct YouTube link remains available.
- Removed the Academy’s standalone website export and public download links.
