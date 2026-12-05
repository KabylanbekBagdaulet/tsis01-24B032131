---
id: 4
date: 2026-12-05
tool: Claude (claude.ai, desktop app with access to the local repository folder)
model: Claude Opus 5.5
stage: debugging
---
## Prompt summary

I gave Claude the Bolt.new export (`project-bolt-sb1-urbqlz7u.zip`) and asked it to save the first output, check the site against the TSIS #01 automated-check rules, and list the problems. Claude reported the problems, and I asked it to fix them in this conversation.

## Exact prompt

Message 1 (with the Bolt export zip attached):

> Тебе нужна первая версия, а ты уже сделал вторую
>
> я просто отправи твой промт и все

Message 2, after Claude listed the problems and asked whether to fix them in Bolt or in this chat:

> здесь со мной, тогда это будет exchange для стадии debugging.

## Complete response

Response 1 (summary of Claude's reply, translated from Russian):

- Claude explained that version 2 in Bolt was created automatically by the Publish/Fix buttons and only added `package.json` and `package-lock.json`.
- It saved the export unchanged to `docs/evidence/first-output/` and the prompt to `docs/evidence/initial-prompt.md`.
- It copied the site to `src/` without `package.json`, `package-lock.json` and `.bolt/`.
- It ran a headless Chromium check at 375 px and 1280 px. All three language buttons were visible and worked, `<html lang>` and `<title>` changed, all 8 `data-section` blocks and `data-testid="menu"` were present, there was no horizontal scroll and there were no console errors.
- It listed five problems:
  1. Invented facts. In Kazakh, the site said I play volleyball for the university team ("Университет командаңда ойнаймын"). In all three languages, the school text claimed a maths/science focus. I never gave either fact.
  2. Wrong Kazakh word. Hobbies were labelled "Серіктестік" ("partnership"), and the static nav said "Таңдаулы".
  3. External asset. `og:image` and `twitter:image` pointed to `https://bolt.new/static/og_default.png`.
  4. Broken static `aria-label="Т theme change"` on the theme button.
  5. Open question: is the name spelled "Кабыланбек" or "Қабыланбек" in Kazakh?

Response 2: Claude applied the fixes below, re-ran the same browser check, and wrote this exchange record.

## Output used

All fixes for problems 1–4. Problem 5 is still open (see Problems found).

## Problems found

- Bolt ignored the prompt rule "do not invent anything else" in two places. This is a false-claims risk for T2.
- Kazakh translation quality: one word with the wrong meaning ("Серіктестік"), plus static HTML text that did not match `i18n.js` ("Таңдаулы", "Жоспар").
- A dependency on the vibe-coding platform's server (bolt.new image) that is not needed on InfinityFree.
- Open: the Kazakh spelling of my name (К/Қ) is not confirmed yet, so it was not changed.

## Changes made

`src/index.html`:
- removed the 3 `og:image` / `twitter:*` meta tags that pointed to bolt.new;
- `aria-label="Т theme change"` → `aria-label="Тақырыпты ауыстыру"`;
- nav: "Таңдаулы" → "Хоббилер", "Жоспар" → "Жоспарлар";
- headings: "Серіктестік және жетістіктер" → "Хоббилер мен жетістіктер", "Серіктестік" → "Хоббилер";
- school text: "Мұнда мен жаратылыстану-математика бағытына негіз болған білім алдым." → "Орта білімді осы мектепте алдым.";
- volleyball text: "Университет командаңда ойнаймын…" → "Волейбол ойнағанды ұнатамын: ол командамен бірге әрекет етуге үйретеді."

`src/js/i18n.js`:
- kk: `nav.activities`, `activities.title` and `activities.hobbiesTitle` → "Хоббилер" / "Хоббилер мен жетістіктер"; school and volleyball texts changed as above;
- ru: school text → "Здесь я получил среднее образование."; volleyball text → "Люблю играть в волейбол: это игра, которая учит действовать вместе с командой.";
- en: school text → "I completed my secondary education here."; volleyball text → "I enjoy playing volleyball: it is a game that teaches you to act together as a team."

The original Bolt output in `docs/evidence/first-output/` was left unchanged for comparison (`diff` between it and `src/`).

## Verification sources

- Headless Chromium check after the fixes, at 375 px and 1280 px. Language buttons were visible; `<html lang>` = kk/ru/en after each click; titles changed; all 8 `data-section` present; no horizontal scroll; no console errors.
- `grep` in `src/index.html`: 0 matches for `bolt.new` and `http://`.
- I compared the content with my own facts: I never said I play for a university team, and the school has no stated maths/science profile.
- TODO (me): re-read the new Kazakh sentences on the page myself, and confirm the name spelling (К/Қ).
