# Agentic code review

## Setup

| | |
|---|---|
| Date | 2026-12-05 |
| Agent | Claude (claude.ai desktop app, with access to the repository folder and a browser/test environment) |
| Model | Claude Opus 5.5 |
| Code reviewed | `src/index.html`, `src/css/style.css`, `src/js/i18n.js`, `src/js/main.js` at the state after the T-19/T-20 content fixes |
| Review criteria | Requirements (`docs/requirements.csv`), security, accessibility, maintainability |
| Context given | Requirements and acceptance criteria, `AGENTS.md` conventions, repository map, Lighthouse report from T-11 |
| Exchange record | [`ai/exchange-06.md`](../ai/exchange-06.md) |

**How the agent reviewed:**
- It compared the static Kazakh HTML with `I18N.kk`.
- It checked that the key sets of the three dictionaries are identical (72 keys each).
- It searched for untranslated `aria-label`s.
- It read `main.js`, used Lighthouse findings, and checked the privacy text against the actual network requests.

**How I verified each finding before deciding:**
- I opened the files.
- I re-ran the browser tests, html-validate and Lighthouse after the fixes.

## Decisions

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
|---|---|---|---|---|
| R-01 | The static Kazakh text in `index.html` (shown without JavaScript) differs from `I18N.kk` in 10 places. For example, the intro still says "Мен Қазақстандағы KBTU-де…" without "3-курс". Sync the HTML with the dictionary | accepted | `AGENTS.md` requires the HTML fallback to equal `I18N.kk`. Otherwise visitors without JS see outdated text | `src/index.html`; check script: 0 mismatches after the fix; T-15 re-run (no-JS page in Kazakh) |
| R-02 | `aria-label`s "Main navigation", "Language" and the logo label are English-only in all three languages; the requirement says all aria-labels are translated | accepted | FR-01, NFR-02: screen-reader users must hear the selected language | New keys `aria.nav`, `aria.lang`, `aria.logo` in `src/js/i18n.js`; `data-i18n-aria` in `src/index.html`; checked in RU ("Основная навигация") and EN ("Main navigation") |
| R-03 | The logo link's accessible name ("Kabylanbek Bagdaulet") does not contain its visible text "KB" (Lighthouse `label-content-name-mismatch`) | accepted | Voice-control users say what they see ("click KB"); WCAG 2.5.3 | Label is now "KB — Kabylanbek Bagdaulet, go to top" (translated); Lighthouse audit now passes, Accessibility 100 ([`lighthouse-mobile-after-review.html`](evidence/automated/lighthouse-mobile-after-review.html)); D-07 closed |
| R-04 | The privacy statement says "no tracking", but the page loads Manrope from Google Fonts, which sees visitors' IP addresses. **Agent's suggestion:** self-host the font files in `src/assets/fonts/` | corrected | The problem is real, but self-hosting adds font files, `@font-face` rules and licence handling to upload and maintain before the deadline. **My correction:** keep Google Fonts and state it honestly in the privacy text in kk, ru and en. Self-hosting is noted as a next improvement | `privacy.text` in `src/js/i18n.js` (3 languages) and `src/index.html`; T-08 re-run |
| R-05 | Add `.htaccess` that redirects `http://` to `https://` and sends an HSTS header | rejected | `.app` is on the browsers' HSTS preload list, so browsers never open this domain over HTTP. A wrong rewrite rule on shared hosting can cause a redirect loop and take the site down. Risk without benefit | `docs/06_deployment.md` (Public URL); T-09 |
| R-06 | Minify CSS and JavaScript (Lighthouse "Minify CSS / Minify JavaScript") | rejected | Performance is already 99 and own files are about 55 KB. Minified code is harder to read, review and explain at the demonstration (NFR-07), and it would need a build step that the project excludes (DD-03) | `evidence/automated/lighthouse-scores.txt`; T-16 |
| R-07 | `main.js` sets an `alt` attribute on the avatar `<svg>`; `alt` is not valid on SVG | accepted | Invalid markup; the SVG already has `role="img"`, so `aria-label` is enough | Avatar uses `data-i18n-aria`; `alt` is now set only on `[data-i18n-alt]` (real `<img>`); test: SVG has no `alt` attribute; html-validate 0 errors |
| R-08 | For visitors with a dark system theme, the page flashes light before `main.js` (at the end of `<body>`) applies the theme | accepted | Visible flicker on every load in dark mode | Small inline script in `<head>` sets `data-theme` before paint, with `localStorage` in `try/catch`; test: `data-theme="dark"` already set when the document becomes interactive |
| R-09 | The Privacy section has no link in the navigation or footer | accepted | NFR-03: every section reachable in one click; the privacy statement should be easy to find | Footer link "Құпиялық / Конфиденциальность / Privacy" → `#privacy` (`src/index.html`, `footer.privacy` in `i18n.js`, `.footer-links` in `style.css`) |

**Summary: 6 accepted** (R-01, R-02, R-03, R-07, R-08, R-09), **1 corrected** (R-04), **2 rejected** (R-05, R-06).

## Verification after the changes

| Check | Before review | After review |
|---|---|---|
| html-validate on `src/index.html` | 0 errors | 0 errors |
| Lighthouse mobile (Perf / A11y / BP / SEO) | 99 / 100 / 100 / 100, `label-content-name-mismatch` failing | 99 / 100 / 100 / 100, `label-content-name-mismatch` passing |
| Static Kazakh HTML vs `I18N.kk` | 10 differences | 0 |
| Keys in kk / ru / en | 72 / 72 / 72 | 76 / 76 / 76, identical sets |
| Browser tests (language persistence, GitHub link, contact and privacy, keyboard, no-JS, blocked storage) | PASS | PASS ([`browser_tests_result_after_review.json`](evidence/automated/browser_tests_result_after_review.json)) |
| Language switch at 375 px and 1280 px, no horizontal scroll, no console errors | PASS | PASS |

The new files were uploaded to `htdocs` again, and the hosted site was re-checked (see [`06_deployment.md`](06_deployment.md)).

## Findings I checked myself and did not take further

- The agent confirmed that the three dictionaries have identical keys, so no missing translations.
- The Kazakh spelling of my name (Кабыланбек / Қабыланбек) is a content question for me as the owner, not a code issue.
