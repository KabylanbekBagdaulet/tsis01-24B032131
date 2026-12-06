---
id: 1
date: 2026-12-05
tool: Claude (claude.ai desktop app)
model: Claude Opus 5.5
stage: planning
---
## Prompt summary

I asked Claude to explain the TSIS #01 task from the PDFs and then to write the first prompt for Bolt.new. Claude asked for my real facts before writing it, so the website would contain no invented information.

## Exact prompt

Message 1 (with `TSIS_01_Submission_Guide.pdf`, `Lesson 14 - Software Engineering - TSIS 01.pdf`, the template zip and screenshots of the MS Form attached):

> што надо делать

Message 2:

> Сгенерируй сайт на Bolt.new. Сохрани точный промпт и первый результат в `docs/evidence/`.
>
> дай промт

Message 3 (my facts):

> моя школа койшибек алмати
>
> я 3 курс универа
>
> - Babayka – first-person horror game (team project)
>
> eхit правильно для назв
>
> какие еще инфо дать тебе? или все

Message 4 (answers to Claude's eight questions):

> волейбол, футбол, шахмат
> 2 1 место в математике межшкол
> 2 место по волейболу в обласьти
> 3 нету
> 4 бэкенд
> 5 https://github.com/KabylanbekBagdaulet
> 6 норм
> 7 синий
> 8 Tue, 13 - 16

## Complete response

Response 1 (translated from Russian, summary of the plan): Claude explained the deliverables:
- the website requirements: content sections, kk/ru/en, the automated-check markers (`data-testid`, `data-section`, `html lang`, 375 px), privacy rules and HTTPS on InfinityFree;
- the repository structure (README, AGENTS, LICENSES, docs 01–08, CSVs, diagrams, evidence, six AI exchanges, submission files, `v1.0` tag);
- the form fields and the integrity rules.

Response 2: a first draft of the Bolt prompt in English with placeholders in square brackets for my facts. It specified a static HTML/CSS/JS site without a build step, 8 sections with `data-section`, the exact `data-testid` language buttons, `html lang` and title updates, `i18n.js`, accessibility, HTTPS-only assets, "no invented facts", the file layout and a minimal design.

Response 3: Claude applied the school, year and game name (Exit) and asked eight questions:
1. hobbies;
2. achievements;
3. extracurricular activities;
4. career plans;
5. links;
6. which projects to keep and my roles;
7. accent colour;
8. group.

It said not to invent anything if I had no answer.

Response 4: the final prompt with my facts filled in. The full text is identical to [`docs/evidence/initial-prompt.md`](../docs/evidence/initial-prompt.md). Claude added that I should save the prompt and the unchanged first output to `docs/evidence/`, and that it had not added my role in team projects because I had not given it.

## Output used

The final prompt was sent to Bolt.new unchanged (see exchange-02). The plan of deliverables was used as the task list for the project.

## Problems found

- The first draft had placeholders that could have been filled with invented text. Claude asked for real facts instead, which was the right approach.
- The draft listed generic subjects (Networks, OOP, Web Development, …) that are not my current courses; this was corrected later (D-06 in `docs/04_testing.md`).
- My role in team projects was left out because I did not give it.

## Changes made

- Placeholders replaced with my real facts: school, 3rd year, hobbies, two achievements, backend plans, GitHub, blue colour.
- The game name was corrected from "Babayka" to "Exit".
- Group `Tue, 13 - 16` written into `submission.json`.

## Verification sources

- I compared the facts in the prompt with my own information and with the task PDFs (required sections, markers, privacy rules).
- The requirements in `docs/requirements.csv` were later derived from the same plan.
