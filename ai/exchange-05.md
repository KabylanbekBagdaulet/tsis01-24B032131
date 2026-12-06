---
id: 5
date: 2026-12-05
tool: Claude (claude.ai desktop app, with access to the local repository folder)
model: Claude Opus 5.5
stage: refactoring
---
## Prompt summary

The Subjects section from Bolt listed generic courses that were not my real current courses. I sent my real timetable and asked Claude to replace the section. This restructured the subject cards (new keys, a course-code element and its style) without changing the rest of the page.

## Exact prompt

Attached: a screenshot of my KBTU timetable, and a screenshot of the Subjects section of my site (English, dark theme) showing Computer Networks, Object-Oriented Programming, Web Development, Introduction to Machine Learning, Software Engineering and Android Development.

> поменяй

## Complete response

Response (translated from Russian). Claude replaced the subjects with the six courses from my timetable in all three languages, with the course code above each name:

| Code | Course |
|---|---|
| CSCI3237 | Introduction to Machine Learning |
| CSCI2208 | Software Development Tools |
| INFT3107 | Fundamentals of Information Systems |
| INFT3106 | Business Fundamentals for Information Systems |
| INFT3135 | Android Mobile Development |
| CSCI1402 | Unity Game Engine I |

The section lead became "Courses I am taking this semester". Claude said:
- the course descriptions were written by it from the course names and are not official descriptions;
- I should tell it if any description does not match what we actually study.

It checked the site in a headless browser and asked me to refresh Live Server and commit.

## Output used

All of it. The subjects are now real, and the cards share one structure:
- `subjects.<key>.title` and `subjects.<key>.text` in `i18n.js`;
- `<p class="course-code">` in `index.html`;
- the `.course-code` style in `style.css`.

## Problems found

- Course descriptions are generic, because they were written from course names. They contain no invented grades or achievements, but they are not official syllabus text.
- The old generic subject keys (`networks`, `oop`, `web`, …) had to be removed in all three dictionaries together, to keep the key sets identical.

## Changes made

- `src/js/i18n.js`: the `subjects` block was rewritten in kk, ru and en with keys `ml`, `tools`, `isf`, `biz`, `android` and `unity`, plus a new `lead`.
- `src/index.html`: six cards regenerated from the dictionary, each with a course code.
- `src/css/style.css`: new `.course-code` rule using `var(--accent)`.

## Verification sources

- Node check that `I18N.en.subjects` has the six keys.
- Headless Chromium run at 375 px and 1280 px in kk, ru and en: buttons visible, no horizontal scroll, no console errors. A screenshot of the Subjects section was taken in Russian.
- Later T-04 (`docs/tests.csv`): six cards with codes in all three languages.
- I compared the course names and codes with my timetable.
