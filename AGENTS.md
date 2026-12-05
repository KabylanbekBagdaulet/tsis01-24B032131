# Agent instructions

Instructions for any AI coding agent (Bolt.new, Claude, Copilot, etc.) working in this repository. Read this file, `README.md` and `docs/01_requirements.md` before changing anything.

## Scope

- This is the personal website of Kabylanbek Bagdaulet (KBTU, Information Systems, 3rd year) for TSIS #01.
- It is a **static one-page site** in `src/`: HTML, CSS and vanilla JavaScript, hosted on InfinityFree at https://24b032131.freedev.app.
- Requirements and acceptance criteria are in `docs/requirements.csv` (FR-01…FR-12, NFR-01…NFR-09, US-01…US-08, AC-01…AC-10).

You may:
- fix bugs, accessibility, responsiveness and translations;
- refactor `src/` without changing behaviour;
- update docs to match the code.

You must not:
- add frameworks, npm packages, a build step, backend code, a database, login, forms, analytics, cookies or external scripts;
- add personal facts (achievements, roles, grades, dates, numbers) that are not already in `src/js/i18n.js` or given by the owner in the prompt;
- publish a phone number, home address, email, grades, documents or photos;
- commit secrets, passwords, tokens or hosting credentials.

## Commands

There is nothing to install or build.

```
# run locally
cd src && python -m http.server 8000        # open http://localhost:8000
# or VS Code: open src/index.html → Go Live

# quick checks before committing
grep -rn "http://" src/ | grep -v "www.w3.org"   # must be empty (SVG namespaces are not links)
grep -rn "data-testid=\"lang-" src/index.html   # kk, ru, en buttons must exist
grep -c "data-section=" src/index.html          # must be 8

# release
git tag v1.0 && git push origin v1.0
git rev-parse v1.0
```

**Deploy:** upload the contents of `src/` to `htdocs/` in the InfinityFree File Manager, then repeat the deployed-site checks from `docs/04_testing.md`.

## Conventions

**Files**
- `src/index.html` is the structure.
- `src/css/style.css` is the presentation (CSS variables in `:root` and `[data-theme="dark"]`, mobile-first, breakpoints 768 px and 900 px).
- `src/js/i18n.js` holds the texts.
- `src/js/main.js` holds the behaviour.
- Assets are SVG only, in `src/assets/`.

**Texts and languages**
- Never hard-code visible text only in HTML. Add a key to **all three** dictionaries in `i18n.js` (`kk`, `ru`, `en`), with the same structure, and mark the element `data-i18n="section.key"`. Use `data-i18n-alt` and `data-i18n-aria` for attributes.
- Keep the Kazakh text in `index.html` identical to `I18N.kk`, because it is the no-JavaScript fallback.
- Kazakh uses proper Cyrillic letters (ә ғ қ ң ө ұ ү һ і). Translations must mean the same thing in all three languages.

**Required markers.** Never remove or rename these:
- `data-testid="lang-kk"`, `"lang-ru"`, `"lang-en"` and `data-testid="menu"`;
- `data-section` = intro, education, subjects, activities, projects, plans, contact, privacy;
- `<meta charset="utf-8">`, the viewport meta tag and a meaningful `<title>`.

**Accessibility**
- One `h1`, headings in order, alt text or `aria-label` for every image and icon.
- Visible focus, skip link, `aria-pressed` on language buttons, `aria-expanded` on the menu button, and respect for `prefers-reduced-motion`.

**Links and storage**
- URLs are only `https://` or relative. External links use `target="_blank" rel="noopener noreferrer"`.
- `localStorage` is used only through `safeGet` and `safeSet` (with `try/catch`). The only keys are `portfolio-lang` and `portfolio-theme`.

**Git**
- Small commits with meaningful messages in English, imperative mood, for example "Fix Kazakh navigation labels".
- Every AI exchange that changes code is recorded in `ai/exchange-NN.md`.

## Acceptance criteria

A change is done only when all of these hold. Full list in `docs/requirements.csv` and tests in `docs/tests.csv`.

1. **AC-01 / AC-03:** clicking KK, RU or EN changes all visible text, the navigation and the title, and sets `<html lang>` to `kk`, `ru` or `en`.
2. **AC-02:** the chosen language survives a page reload.
3. **AC-04:** Education shows KBTU, the major and the school; Subjects shows six courses with codes in the current language.
4. **AC-05:** "View my GitHub" opens https://github.com/KabylanbekBagdaulet in a new tab.
5. **AC-06 / AC-07:** at 375 px the ☰ menu opens, scrolls to the chosen section and closes; there is no horizontal scrolling; KK, RU and EN stay visible.
6. **AC-08:** contact is through GitHub only; no phone, email or address; the privacy statement is present.
7. **AC-09:** https://24b032131.freedev.app loads over HTTPS without certificate warnings, console errors, broken links or missing files.
8. **AC-10:** keyboard only: the skip link comes first and every control has visible focus and works with Enter.
9. The site contains no invented facts. If information is missing, leave a `TODO` comment and ask the owner.

- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
