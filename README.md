# TSIS #01 personal website

Trilingual (Kazakh / Russian / English) personal website, built through a documented vibe-coding workflow for the KBTU Software Engineering course.

## Student

| | |
|---|---|
| Name | Kabylanbek Bagdaulet |
| Student ID | 24B032131 |
| Program | Information Systems, KBTU, 3rd year |
| Group | Tue, 13 - 16 |

## Links

| | |
|---|---|
| Website (HTTPS) | https://24b032131.freedev.app |
| Repository | https://github.com/KabylanbekBagdaulet/tsis01-24B032131 |
| Release | tag `v1.0` |
| Vibe-coding platform | Bolt.new (first version generated on 2026-12-05) |
| Hosting | InfinityFree, free subdomain, system-wide HTTPS certificate |

## Scope

A one-page static site that presents:

- **intro:** name, tagline, short introduction;
- **education:** KBTU, Information Systems, 3rd year; Koishybek school, Almaty;
- **subjects:** six current courses with codes and descriptions;
- **activities:** hobbies and achievements;
- **projects:** QuickHabit, DateApp, Heart Disease Classification, Exit, EduAccess;
- **plans:** future study and career plans;
- **contact:** GitHub only;
- **privacy:** a short privacy statement.

The site has:

- full kk / ru / en versions with a switcher on every screen size;
- a light/dark theme;
- a responsive layout from 375 px;
- no login, no backend, no database, no cookies and no analytics.

Out of scope: authentication, contact form, server code, personal data such as phone, address, email, grades or photos. Details are in [docs/01_requirements.md](docs/01_requirements.md).

## How to run

The site is plain HTML, CSS and JavaScript. There is no build step and nothing to install.

**Locally:**

1. Clone: `git clone https://github.com/KabylanbekBagdaulet/tsis01-24B032131.git`
2. Open `src/index.html` in a browser, **or** serve the folder:
   - VS Code: open `src/index.html` → **Go Live** (Live Server extension), or
   - Python: `cd src` then `python -m http.server 8000`, and open http://localhost:8000

**Deploy to InfinityFree:**

1. In the InfinityFree panel, open the **File Manager** and go to `htdocs/`.
2. Upload the *contents* of `src/` (`index.html`, `css/`, `js/`, `assets/`). A zip with **Upload & Extract** also works.
3. Open https://24b032131.freedev.app and run the deployed-site checks in [docs/04_testing.md](docs/04_testing.md).

**Release:**

```
git tag v1.0
git push origin v1.0
git rev-parse v1.0      # 40-character SHA for the submission form
```

## Repository map

```
tsis01-24B032131/
├── README.md               this file
├── AGENTS.md               instructions for AI coding agents
├── LICENSES.md             sources and licenses of reused items
├── submission.json         submission metadata
├── src/                    website, exactly as uploaded to htdocs
│   ├── index.html
│   ├── css/style.css
│   ├── js/i18n.js          all texts: I18N = { kk, ru, en }
│   ├── js/main.js          language, theme, menu, animations
│   └── assets/favicon.svg
├── docs/
│   ├── 01_requirements.md  audience, goals, scope, risks, backlog (T1)
│   ├── 02_content_privacy.md  content inventory, privacy, ethics (T2)
│   ├── 03_design.md        architecture, decisions, diagrams (T3)
│   ├── 04_testing.md       automated, manual and security tests (T6)
│   ├── 05_ai_review.md     agentic code review (T7)
│   ├── 06_deployment.md    launch evidence (T8)
│   ├── 07_reflection.md    reflection, 400–600 words
│   ├── 08_checkpoints.md   teacher supervision checkpoints
│   ├── requirements.csv    FR / NFR / US / AC with IDs
│   ├── tests.csv           tests mapped to AC
│   ├── diagrams/           Mermaid sources (.mmd), PNG renders, wireframes
│   └── evidence/           initial prompt, first Bolt output, screenshots
├── ai/
│   └── exchange-01.md … exchange-06.md   AI exchanges (planning → review)
└── submission/
    ├── 01_Report.pdf
    ├── 02_Source.txt
    ├── 03_AI_Evidence.pdf
    ├── 04_Demo.txt
    └── 05_presentation.pptx
```


> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.

> In submission.json, `group` must be exactly one of: `Tue, 13 - 16`, `Tue, 16 - 19`, `Thu, 14 - 17`.
