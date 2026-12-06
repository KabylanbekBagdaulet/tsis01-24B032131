# Testing, security and quality

All executed tests are in [`tests.csv`](tests.csv): 20 tests, and every acceptance criterion AC-01…AC-10 is covered at least once. Results: 19 PASS, 1 FAIL that was fixed and re-tested (T-19 → T-20).

## Requirements traceability

| AC | User story / requirement | Test(s) | Result |
|---|---|---|---|
| AC-01 | US-01 / FR-01: switch to Russian | T-01 | PASS |
| AC-02 | US-01 / FR-02: language remembered | T-02 | PASS |
| AC-03 | US-02 / FR-02: Kazakh default, `html lang` | T-03 | PASS |
| AC-04 | US-03 / FR-04, FR-05: education and 6 courses in each language | T-04 | PASS |
| AC-05 | US-04 / FR-07: GitHub link in new tab | T-05 | PASS |
| AC-06 | US-05 / FR-10: mobile menu | T-06 | PASS |
| AC-07 | US-05 / NFR-01: no horizontal scroll at 375 px | T-07 | PASS |
| AC-08 | US-06 / FR-09, NFR-04: safe contact and privacy statement | T-08 | PASS |
| AC-09 | US-07 / FR-12, NFR-05: deployed site over HTTPS | T-09 | PASS |
| AC-10 | US-08 / NFR-02: keyboard use | T-10 | PASS |
| — | NFR-02 accessibility (automated) | T-11 | PASS |
| — | NFR-07 valid HTML | T-12 | PASS |
| — | NFR-05 security | T-13 | PASS |
| — | NFR-04, NFR-07 graceful failure | T-14, T-15 | PASS |
| — | NFR-06 performance | T-16 | PASS |
| — | SEO and best practices | T-17 | PASS |
| — | NFR-08 browser compatibility | T-18, M-01 (Android), M-02 (Edge) | PASS |
| — | NFR-09 content accuracy | T-19 → T-20 | FAIL → fixed → PASS |

## Automated checks

All automated checks ran on 2026-12-05. Scripts and raw results are in [`evidence/automated/`](evidence/automated/).

| Tool | What it checks | Result |
|---|---|---|
| Playwright (Chromium) script [`browser_tests.py`](evidence/automated/browser_tests.py) against `src/` on `localhost` | Language persistence, content in 3 languages, GitHub link, contact and privacy, theme, keyboard focus order, blocked `localStorage`, disabled JavaScript, 404 | All expected values. Raw output: [`browser_tests_result.json`](evidence/automated/browser_tests_result.json) |
| JavaScript checks in Chrome on the **hosted** site | HTTPS, encoding, markers, language switching, status codes, `http://` resources, console, 375 px frame with menu | All PASS, listed in [`06_deployment.md`](06_deployment.md) |
| Lighthouse 13.7.0, mobile | Performance 99, Accessibility 100, Best Practices 100, SEO 100 | [`lighthouse-mobile.html`](evidence/automated/lighthouse-mobile.html) |
| html-validate (recommended preset) | HTML validity of `src/index.html` | 0 errors ([`html-validate.txt`](evidence/automated/html-validate.txt)) |
| `grep` scan of the repository | Passwords, keys, tokens, private keys; `http://` links in `src/` | Only explanatory sentences in docs; 0 `http://` links (SVG namespace excluded) |

Limitations of the automated checks:
- Lighthouse and the Playwright script ran on the local copy of `src/`, because the hosting's bot check (`?i=1`) blocks headless tools. The local files are identical to the uploaded ones.
- Firefox and WebKit engines were not available in the test environment; other browsers are covered by the manual tests.

## Manual user testing

Manual tests are done by me and by **at least one other person** on a real device, on the hosted site https://24b032131.freedev.app. Each row is filled in only after the test is really done.

| ID | Tester | Device / browser | Task given | Expected | What happened | Result | Defect / fix |
|---|---|---|---|---|---|---|---|
| M-01 | Me, 2026-12-05 19:39 | Android phone, in-app browser, Wi-Fi | Open the site, switch KK → RU → EN, open the ☰ menu, open GitHub | All works, no sideways scroll | Site opened over HTTPS in dark theme. KK, RU and EN switched all texts. KK/RU/EN and ☰ stayed visible next to the logo. ☰ showed all 7 sections and changed to ✕. The GitHub button opened my profile. No horizontal scrolling | PASS | — |
| M-02 | Me, 2026-12-05 19:42–19:43 | Windows, Microsoft Edge | Open https://24b032131.freedev.app on desktop | Site opens in all languages | 19:42: Edge kept loading and still showed the previous page (Yandex), because Edge still had the old DNS answer for the new domain. Chrome opened the site at the same time. After `edge://net-internals/#dns` → Clear host cache the site opened at 19:43 (`https://…/?i=1`, hosting bot check), in Kazakh, in dark theme following the system setting | PASS after DNS cache clear | Not a site defect: DNS delay of a new domain (see 06_deployment.md) |
| M-03 | Didar (another person, named with his permission), 2026-12-05 | His own phone | "Find what courses I am taking this semester, in Russian, then find my projects and my GitHub" | Finds Subjects and Projects without help | He opened the public URL on his phone and did the task on his own. He reported that everything worked and nothing was unclear | PASS | None reported |
| M-04 | Didar, 2026-12-05 | His own phone | "Read the page in Kazakh and tell me if any text is wrong or unnatural" | No errors found, or errors are listed | He said everything was fine ("все норм"); no specific problems in the Kazakh text were reported | PASS | None reported |

Evidence: M-01 `evidence/deployed-mobile-kk.jpg`, `-ru.jpg`, `-en.jpg`, `evidence/m01-mobile-menu-open.jpg`, `evidence/m01-mobile-github.jpg`; M-02 `evidence/m02-edge-desktop-kk.png`. M-03 and M-04: his verbal feedback, recorded above; no screenshots were taken.

## Defects and corrections

| ID | Found by | Defect | Severity | Fix | Verified |
|---|---|---|---|---|---|
| D-01 | Content review of Bolt output (T-19) | Invented fact: "plays for the university volleyball team" (kk) / "plays in a team" (ru, en) | High: false claim | Rewritten in all languages ([`ai/exchange-04.md`](../ai/exchange-04.md)) | T-20 |
| D-02 | T-19 | Invented fact: the school described as maths/science oriented | High: false claim | Replaced with a neutral sentence in kk, ru, en | T-20 |
| D-03 | T-19 | Wrong Kazakh term "Серіктестік" ("partnership") for hobbies; nav "Таңдаулы" | Medium | "Хоббилер", "Хоббилер мен жетістіктер" | T-20 |
| D-04 | Code review of Bolt output | `og:image` and `twitter:image` loaded from `https://bolt.new/static/...` | Medium: third-party dependency, wrong preview image | Meta tags removed | T-09, T-13 |
| D-05 | Code review of Bolt output | Static `aria-label="Т theme change"` (garbled) | Low | Replaced with "Тақырыпты ауыстыру" | T-10 |
| D-06 | Owner review | Subjects were a generic list, not my real courses | Medium: inaccurate | Replaced with 6 timetable courses with codes | T-04 |
| D-07 | Lighthouse (T-11) | Logo link's `aria-label` ("Kabylanbek Bagdaulet") does not include the visible text "KB" | Low | Label changed to "KB — Kabylanbek Bagdaulet…" in 3 languages (R-03 in [`05_ai_review.md`](05_ai_review.md)) | Lighthouse after review: audit passes |

## HTTPS, input validation, secrets, authentication, failure handling, backup

| Area | How it is handled | Evidence |
|---|---|---|
| **HTTPS** | InfinityFree system-wide certificate for the free subdomain; `.app` is HSTS-preloaded, so browsers always use HTTPS; all resources are `https://` or relative | T-09, `06_deployment.md` |
| **Input validation** | The site has no forms or user input. The only input is a language code from `localStorage`; `main.js` accepts only `kk`, `ru`, `en` (and `light`, `dark` for the theme) and otherwise falls back to the default. Texts are inserted with `textContent`, not `innerHTML`, so no HTML is injected | `src/js/main.js` (`resolveLang`, `resolveTheme`, `applyLanguage`) |
| **Secrets** | Nothing secret exists: no backend, API keys or login. The repository was scanned for passwords, keys and tokens; hosting and account passwords are never written to files or the form | T-13 |
| **Authentication** | Not implemented on purpose: no private content is published, so a login would add risk without benefit (see `01_requirements.md`, Exclusions) | — |
| **Graceful failure** | `localStorage` wrapped in `try/catch` (T-14); without JavaScript the Kazakh content is still readable (T-15); a font fallback list is used if Google Fonts is unavailable; `IntersectionObserver` and `prefers-reduced-motion` fall back to showing all sections | T-14, T-15, `src/js/main.js` |
| **External links** | `target="_blank"` links use `rel="noopener noreferrer"` | T-05 |
| **Backup** | The source is in Git: a local clone plus the public GitHub repository; release tag `v1.0`; the first Bolt output is kept in `docs/evidence/first-output/`; `src/` can be re-uploaded to `htdocs` at any time | GitHub repository |
