---
id: 3
date: 2026-12-05
tool: Claude (claude.ai desktop app, with a shell, a headless browser and access to my Chrome)
model: Claude Opus 5.5
stage: testing
---
## Prompt summary

After the site went live, I asked Claude to test it against the acceptance criteria and to fill `docs/tests.csv` and `docs/04_testing.md`. The manual tests were done by me and another person.

## Exact prompt

Claude offered the next step:

> Следующий шаг — `tests.csv` и `04_testing.md` (минимум 12 тестов), плюс ручной тест с другим человеком. Начинаю?

My reply:

> давай

Later messages in the same exchange, with my results of the manual tests:
- Screenshots from my phone in KK, RU and EN, the open menu, GitHub, and the site in Edge.
- > не открывается

  This was about Edge at 19:42.
- > с телефона сделал, все норм
  >
  > Дидар

## Complete response

Response 1 (translated from Russian). Claude:
- installed html-validate and Lighthouse;
- wrote a Playwright browser test script (`docs/evidence/automated/browser_tests.py`);
- ran it against a local copy of `src/`, and also ran JavaScript checks on the hosted site in my Chrome.

Results reported:
- 20 tests: 19 PASS and 1 FAIL that was fixed and re-tested (T-19 → T-20). Every AC from AC-01 to AC-10 is covered.
- Lighthouse mobile: Performance 99, Accessibility 100, Best Practices 100, SEO 100.
- html-validate: 0 errors. Secret scan: only explanatory sentences in the docs.
- 7 defects recorded (D-01…D-07). D-07 was new: the logo's `aria-label` did not match the visible "KB". It was passed to the review.
- Claude asked me for manual tests M-01…M-04, including one with another person, and explained what to record.

Response 2 (Edge did not open the site): Claude explained this was Edge's cached DNS answer, not a site bug, and told me how to clear it (`edge://net-internals/#dns`). It suggested recording it honestly as the M-02 result.

Response 3 (screenshots): Claude saved my screenshots to `docs/evidence/` and filled M-01 (phone) and M-02 (Edge, PASS after the DNS cache was cleared).

Response 4 (Didar): Claude filled M-03 and M-04 with only what I reported. Didar used his own phone; everything worked; no specific problems in the Kazakh text were reported. Claude suggested asking him to read the Kazakh version separately if he had not.

## Output used

`docs/tests.csv` (20 tests), `docs/04_testing.md` (traceability, automated checks, manual tests M-01…M-04, defects, security), and the test evidence in `docs/evidence/automated/` and `docs/evidence/`.

## Problems found

- Lighthouse and Playwright could not run on the hosted URL, because InfinityFree's bot check (`?i=1`) blocks headless tools. They ran on the identical local files; the hosted site was checked in a real Chrome instead.
- Firefox and WebKit were not available in the test environment; browser coverage comes from Chrome, Edge and my Android phone.
- Edge failed to open the new domain at first (DNS cache). This is not a site defect, but a deployment limitation.
- The tester's feedback is short ("все норм"), so the manual test evidence for M-03 and M-04 is his verbal report only.

## Changes made

- No site code was changed in this exchange.
- D-07 was handed to the review and fixed there (exchange-06, R-03).

## Verification sources

- Raw outputs: `docs/evidence/automated/browser_tests_result.json`, `lighthouse-mobile.html`, `lighthouse-scores.txt`, `html-validate.txt`.
- Hosted-site checks listed in `docs/06_deployment.md`.
- My own phone and Edge screenshots.
- Didar's report to me.
