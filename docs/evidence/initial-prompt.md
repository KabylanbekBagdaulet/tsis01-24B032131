# Initial prompt

- Date: 2026-12-05
- Platform: Bolt.new (free plan), project "Student Portfolio Website"
- Model: not shown in the Bolt UI
- Prompt drafted with help from Claude (claude.ai), then sent to Bolt unchanged.

## Exact prompt sent to Bolt.new

```text
Build a personal portfolio website for a university student. Plain static site only: HTML5, CSS, vanilla JavaScript. No React, no Vite, no build step, no npm packages, no backend, no database, no login. It must run by opening index.html and be uploadable as-is to static PHP hosting (InfinityFree htdocs).

## Owner (use only these facts, do not invent anything else)
- Name: Kabylanbek Bagdaulet
- University: Kazakh-British Technical University (KBTU), Almaty, Kazakhstan
- Major: Information Systems, 3rd year
- Previous high school: Koishybek school, Almaty
- Hobbies: volleyball, football, chess
- Achievements: 1st place in an inter-school mathematics olympiad; 2nd place in a regional volleyball competition
- Future plans: become a backend developer
- GitHub: https://github.com/KabylanbekBagdaulet

## Structure
One page index.html with these sections, in this order, each with a data-section attribute:
1. data-section="intro" – name, one-line tagline ("Information Systems student at KBTU, aspiring backend developer"), short introduction
2. data-section="education" – KBTU (Information Systems, 3rd year) and previous high school (Koishybek school, Almaty), shown as a simple timeline
3. data-section="subjects" – completed and current subjects as cards with 1–2 sentence descriptions: Computer Networks, Object-Oriented Programming, Web Development, Introduction to Machine Learning, Software Engineering, Android Development
4. data-section="activities" – hobbies (volleyball, football, chess) and achievements (the two above) as cards with inline SVG icons
5. data-section="projects" – project cards with title, short description and tech stack:
   - QuickHabit – Android habit tracker app (Kotlin, Jetpack Compose)
   - DateApp – web application with Angular frontend and Django backend (team project)
   - Heart Disease Classification – machine learning classification project (Python, team project)
   - Exit – first-person horror game: the player searches for keys while a monster chases them; difficulty rises after each key (team project)
   - EduAccess – offline single-file HTML educational platform supporting UN SDG 4 (Quality Education)
   No per-project links. Below the cards, one button "View my GitHub" linking to https://github.com/KabylanbekBagdaulet (target="_blank" rel="noopener noreferrer").
6. data-section="plans" – future plans: grow as a backend developer, keep building server-side and full-stack projects, look for internship opportunities. Keep it short and modest.
7. data-section="contact" – contact via GitHub link only. No phone number, no email, no home address, no contact form.
8. data-section="privacy" – short privacy statement: the site uses no cookies, no tracking and no analytics; only the chosen language and theme are saved in the browser's localStorage; personal information is limited to what is shown on this page.

Sticky header with initials logo "KB", navigation links to each section, and the language switcher. On mobile (< 768px) the navigation collapses into a hamburger button. Keep the three language buttons always visible in the header on all screen sizes. Give the hamburger button data-testid="menu", aria-expanded and aria-controls.

## Three languages: Kazakh, Russian, English (all mandatory)
- Language buttons, exactly:
  <button data-testid="lang-kk">KK</button>
  <button data-testid="lang-ru">RU</button>
  <button data-testid="lang-en">EN</button>
- ALL visible text (headings, paragraphs, navigation, buttons, alt texts, aria-labels, footer, theme toggle) plus <title> and meta description must be translated. Put translations in js/i18n.js as an object { kk: {...}, ru: {...}, en: {...} } and mark elements with data-i18n="key" (and data-i18n-alt / data-i18n-aria for attributes).
- Switching language must set document.documentElement.lang to "kk", "ru" or "en", update document.title and meta description, mark the active button with aria-pressed="true", and save the choice in localStorage (wrap localStorage in try/catch). Default language: Kazakh unless a saved choice exists.
- Write natural, grammatically correct Kazakh (Cyrillic, with letters ә ғ қ ң ө ұ ү һ і) and Russian, not word-by-word translation.

## Technical requirements
- <meta charset="utf-8">, <meta name="viewport" content="width=device-width, initial-scale=1">, meaningful <title>, meta description.
- Semantic HTML: header, nav, main, section, footer; exactly one h1; logical heading order.
- Every <img> has meaningful alt text. No stock photos of people; use an SVG avatar with initials "KB" and inline SVG icons only (no external icon CDN).
- No horizontal scroll at 375px width. Mobile-first responsive CSS with CSS variables in css/style.css.
- Accessibility: visible keyboard focus, skip-to-content link, WCAG AA color contrast, respect prefers-reduced-motion.
- Subtle animations: fade-in of sections on scroll (IntersectionObserver), smooth scrolling, hover effects on cards.
- Only HTTPS or relative URLs, no http:// assets. No external scripts. A Google Font over https is allowed (choose one that supports Kazakh Cyrillic, e.g. Inter or Manrope).
- No lorem ipsum, no invented facts, grades, numbers, dates or roles. If something is missing, leave a TODO comment in i18n.js instead of inventing it.
- No secrets, API keys, analytics or tracking code.
- Footer: "© 2026 Kabylanbek Bagdaulet" (translated).

## File layout
index.html
css/style.css
js/i18n.js
js/main.js
assets/ (svg only)

## Design
Clean, minimal, professional, inspired by karpathy.ai and mihaileric.com: lots of white space, readable typography, light theme with a dark mode toggle (saved in localStorage). Main accent color: blue (for example #2563eb, with lighter and darker shades). Make it look original, not like a generic template.
```

## First usable output

- Folder `first-output/`: the project exported from Bolt on 2026-12-05, unchanged.
- The export was taken after Bolt's version 2. Version 2 only added `package.json` and `package-lock.json` (a no-op build script), after Bolt's own publish step failed with `npm ENOENT`. The site files (`index.html`, `css/`, `js/`, `assets/`) are the version 1 output.
- Screenshots: `first-output-375px.png` (mobile) and `first-output-1280px.png` (desktop), taken locally in headless Chromium.
- Copied to `src/` without `package.json`, `package-lock.json` and `.bolt/`, which are not needed for static hosting.
