# Deployment and launch

## Hosting platforms (all must use HTTPS)

| Platform | Used for | HTTPS |
|---|---|---|
| InfinityFree (free plan) | Hosting of the website: account `if0_43620575`, free subdomain, files in `htdocs/` | ✔ The free subdomain is covered by InfinityFree's system-wide certificate. The panel says: "Free subdomains no longer support custom SSL certificates and are automatically protected by a system-wide certificate." |
| GitHub | Source repository (public) | ✔ https://github.com/KabylanbekBagdaulet/tsis01-24B032131 |
| Bolt.new | Vibe-coding platform for the first version | ✔ https://bolt.new |
| Google Fonts | Manrope web font | ✔ https://fonts.googleapis.com |

No hosting credentials are stored in this repository.

## Public URL

**https://24b032131.freedev.app**

The `.app` top-level domain is on the browsers' HSTS preload list, so browsers always open it over HTTPS, even when `http://` is typed.

## Release tag

`v1.0`: the full 40-character SHA from `git rev-parse v1.0` is written in the submission form. The commit marked with this tag is the one whose `src/` matches the files in `htdocs/`.

## Launch date

- **2026-12-05:** subdomain created and files uploaded through the InfinityFree File Manager (**Upload & Extract** of a zip with the contents of `src/`).
- **2026-12-05, about 19:15 (UTC+5):** the site first opened publicly. It took about 30 minutes after the upload because the new domain had to propagate through DNS.
- **2026-12-05, about 20:10 (UTC+5):** re-deployed after the agentic review (`05_ai_review.md`): `index.html`, `css/style.css`, `js/i18n.js` and `js/main.js` replaced through **Upload & Extract**. Re-checked on the hosted site: translated `aria-label`s ("Основная навигация" / "Main navigation" / "Негізгі навигация"), footer link Privacy in 3 languages, Google Fonts sentence in the privacy text, 8 sections, HTTPS, no horizontal scroll at 375 px, no console errors.

## Screenshots

| File | What it shows |
|---|---|
| `evidence/deployed-desktop-kk.jpg` | Hosted site in Kazakh, desktop, https address |
| `evidence/deployed-desktop-ru.jpg` | Hosted site in Russian, desktop |
| `evidence/deployed-desktop-en.jpg` | Hosted site in English, desktop |
| `evidence/deployed-mobile-kk.jpg`, `-ru.jpg`, `-en.jpg` | Hosted site on my Android phone in KK, RU and EN (dark theme) |
| `evidence/m01-mobile-menu-open.jpg` | Mobile ☰ menu open |
| `evidence/m02-edge-desktop-kk.png` | Hosted site in Microsoft Edge on Windows |
| `evidence/first-output-375px.png`, `first-output-1280px.png` | First Bolt output, local, for comparison |

## Checks on hosted site

Run on 2026-12-05 in Chrome on Windows against https://24b032131.freedev.app. The mobile checks used a 375 × 812 px frame of the hosted page.

| Check | Result |
|---|---|
| Page served over HTTPS (`location.protocol`) | PASS: `https:` |
| Encoding | PASS: `UTF-8`; Kazakh letters ә ғ қ ң ө ұ ү һ і display correctly |
| `meta viewport`, meaningful `<title>` | PASS |
| `data-testid` lang-kk, lang-ru, lang-en and menu present | PASS: all 4 |
| `data-section` blocks | PASS: intro, education, subjects, activities, projects, plans, contact, privacy |
| Clicking RU, EN, KK changes `<html lang>`, title, navigation and headings | PASS: `ru` / `en` / `kk`, e.g. "Предметы" / "Subjects" / "Пәндер" |
| Language remembered after reload | PASS: the page reopened in the last chosen language |
| Exactly one `h1`; images without `alt` | PASS: 1 `h1`, 0 images without `alt` |
| Files load: `css/style.css`, `js/i18n.js`, `js/main.js`, `assets/favicon.svg` | PASS: HTTP 200 with correct content types |
| Insecure `http://` resources | PASS: none (all resources are https) |
| Scripts on the page | PASS: only `js/i18n.js` and `js/main.js` from the same site |
| Console errors | PASS: none |
| 375 px: horizontal scrolling in kk, ru, en | PASS: none (content width 360 px within 375 px) |
| 375 px: KK, RU, EN and ☰ visible, navigation links hidden behind ☰ | PASS |
| 375 px: ☰ opens the menu (`aria-expanded=true`); choosing "Projects" scrolls to the section and closes the menu | PASS |
| Real phone, all three languages (2026-12-05 19:39, Android) | PASS: see `04_testing.md` M-01 |
| Microsoft Edge, Windows | PASS after Edge's DNS cache was cleared (M-02) |

The full test list is in [`04_testing.md`](04_testing.md) and [`tests.csv`](tests.csv).

## Hosting limitations

- **Bot protection:** on the first visit InfinityFree runs a JavaScript/cookie check and redirects to `/?i=1`. Normal browsers pass automatically. Tools without JavaScript or cookies (curl, some link checkers) get the check page instead of the site.
- **DNS delay:** a new subdomain can take up to 72 hours to be reachable everywhere. Here it took about 30 minutes.
- **No custom certificate:** free subdomains cannot install their own SSL certificate; the shared system certificate is used.
- **Free plan limits:** daily hits and CPU limits, no SLA. The site is static and small (about 55 KB of own files), so it is well inside the limits.
- **Browser cache after updates:** right after the re-deploy, Chrome still used the old cached `js/i18n.js` and `js/main.js` with the new `index.html`, until a hard reload (Ctrl+Shift+R). Returning visitors may need to reload once after an update. A version query in the asset URLs (e.g. `js/main.js?v=2`) would fix this; noted as a next improvement.
- **Deploying updates:** files are uploaded by hand in the File Manager. After every change in `src/` the same files must be uploaded again, so the site and the tagged commit stay identical.
