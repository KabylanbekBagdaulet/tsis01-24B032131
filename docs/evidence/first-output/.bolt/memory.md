# Project memory

## Product intent & audience

- Personal portfolio for Kabylanbek Bagdaulet, 3rd-year Information Systems student at KBTU (Almaty), aspiring backend developer.
- Audience: recruiters, internship coordinators, peers. Goal: showcase education, subjects, projects, and activities simply.
- Strictly static: HTML5 + CSS + vanilla JS, no backend, runs by opening `index.html`; deployable as-is to InfinityFree htdocs.

## Brand personality & voice

- Modest, professional, factual; no invented facts, numbers, grades, or roles.
- Trilingual (Kazakh default, Russian, English) with natural phrasing. Kazakh uses proper Cyrillic letters (ә ғ қ ң ө ұ ү һ і).

## Visual design & UX direction

- Clean, minimal, inspired by karpathy.ai / mihaileric.com: lots of white space, readable typography.
- Font: Manrope (Google Fonts, https). Accent: blue #2563eb with lighter/darker shades via CSS variables.
- Light theme + dark mode toggle (persisted). Original look, not template-like.
- Mobile-first; no horizontal scroll at 375px; nav collapses to hamburger < 768px; language buttons always visible in header.
- Accessibility: skip-to-content link, visible focus, WCAG AA contrast, prefers-reduced-motion respected.
- Motion: IntersectionObserver fade-ins, smooth scroll, card hover effects — subtle only.
- Visuals: inline SVG only (KB initials avatar, SVG icons); no photos of people, no icon CDNs.

## Decisions, constraints & rationale

- Single-page structure, fixed section order via `data-section`: intro, education (timeline), subjects (cards), activities (cards), projects (cards + "View my GitHub" button), plans, contact (GitHub only), privacy.
- i18n in `js/i18n.js` as `{ kk, ru, en }`; elements use `data-i18n` / `data-i18n-alt` / `data-i18n-aria`; choice in localStorage wrapped in try/catch; updates `<html lang>`, `<title>`, meta description; active button gets `aria-pressed="true"`. Lookup supports flat keys (e.g. `aria.themeToggle`) and paths — fixed in main.js.
- Privacy: no cookies/tracking/analytics; only language + theme in localStorage; contact via GitHub link only.
- All URLs HTTPS or relative; no external scripts.
- Missing info → TODO comments in i18n.js, never invented.
- File layout: `index.html`, `css/style.css`, `js/i18n.js`, `js/main.js`, `assets/` (SVG only).
- Known projects: QuickHabit (Kotlin/Compose), DateApp (Angular + Django, team), Heart Disease Classification (Python, team), Exit (horror game, team), EduAccess (offline single-file HTML, SDG 4).
- Deployment fix (2026-12-05): platform build failed with npm ENOENT (no package.json). Added a minimal `package.json` with a no-op build script that just verifies files exist — no dependencies, no compile step; site output unchanged.
- Open note to user: school name spelling in Kazakh/Russian ("Қойшыбек мектебі" / "Школа имени Койшыбека") awaits confirmation of an official spelling.

## Open questions & assumptions

- Official Kazakh/Russian spelling of Koishybek school name not confirmed.
- Footer year fixed as 2026 per spec; may need updating later.
- Assume InfinityFree PHP hosting has no special constraints beyond static files.
- Assume deployment platform requires a package.json/build script even for static sites; if deployments fail again, check whether the no-op script still passes.