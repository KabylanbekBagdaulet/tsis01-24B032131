# Design

## Sitemap and wireframes

The site is one page, `index.html`. Navigation links in the header jump to anchors.

| File | What it shows |
|---|---|
| [`diagrams/sitemap.mmd`](diagrams/sitemap.mmd) → `sitemap.png` | Page, the 8 sections with their `data-section` names, and external links |
| [`diagrams/wireframes.html`](diagrams/wireframes.html) | Low-fidelity wireframe source (grey boxes, one responsive file) |
| `diagrams/wireframe-desktop.png` | Wireframe at 1280 px: full navigation in the header, intro with avatar, cards in a grid |
| `diagrams/wireframe-mobile.png` | Wireframe at 375 px: navigation behind the ☰ button, KK/RU/EN still visible, cards in one column, avatar hidden |

```mermaid
flowchart TD
    ROOT["index.html — header: KB, nav, KK/RU/EN, theme, menu"]
    ROOT --> A[intro] & B[education] & C[subjects] & D[activities]
    ROOT --> E[projects] & F[plans] & G[contact] & H[privacy]
    E --> GH([GitHub profile])
    G --> GH
```

## UML diagrams

Sources are editable Mermaid files; PNG renders are next to them.

1. **Sequence diagram**, [`diagrams/sequence-language-switch.mmd`](diagrams/sequence-language-switch.mmd): page load with a saved or default language, then a click on `lang-en`.
2. **Component diagram**, [`diagrams/component.mmd`](diagrams/component.mmd): the files on the hosting, the browser `localStorage`, Google Fonts and GitHub, and how they depend on each other.

```mermaid
sequenceDiagram
    actor V as Visitor
    participant M as js/main.js
    participant I as js/i18n.js
    participant S as localStorage
    V->>M: page load
    M->>S: safeGet("portfolio-lang")
    S-->>M: saved value or null → "kk"
    M->>I: I18N[lang]
    M-->>V: texts, html lang, title, aria-pressed updated
    V->>M: click [data-testid=lang-en]
    M->>I: I18N.en
    M-->>V: page in English, html lang="en"
    M->>S: safeSet("portfolio-lang","en")
```

## Architecture and page structure

A static client-side site: HTML, CSS and JavaScript only. There is no server code, database or build step. InfinityFree serves the files from `htdocs` over HTTPS.

```
src/                      (= htdocs on InfinityFree)
├── index.html            structure: header, main with 8 <section data-section>, footer
├── css/style.css         presentation: CSS variables, light/dark theme, mobile-first media queries
├── js/i18n.js            content: I18N = { kk: {...}, ru: {...}, en: {...} }
├── js/main.js            behaviour: language, theme, mobile menu, active link, reveal animation
└── assets/favicon.svg    tab icon
```

- **Content is separate from presentation.** Every translatable element has a `data-i18n="key"` attribute; attributes use `data-i18n-alt` and `data-i18n-aria`. The texts live only in `i18n.js`. The Kazakh text is also written in the HTML, so the page shows something before JavaScript runs.
- **Semantic structure:** `header`, `nav`, `main`, `section`, `article` for cards, `footer`, one `h1`, then `h2` and `h3` in order.
- **Components on the page:** header (logo, navigation, language switcher, theme toggle, menu button), timeline (education), card grid (subjects, hobbies, achievements, projects), button links (GitHub).

## Navigation

- The header is sticky. Its links lead to `#intro`, `#education`, `#subjects`, `#activities`, `#projects`, `#plans` and `#contact`. The privacy section has no menu link; it is the last section, right after Contact.
- `main.js` highlights the link of the section in view.
- **Below 768 px** the links collapse behind the button `data-testid="menu"`, which has `aria-expanded` and `aria-controls="site-nav"`. Choosing a link, clicking outside or pressing Esc closes the menu.
- The **KK / RU / EN buttons stay visible on every screen size**, so the visitor can always change language and never gets lost.
- A skip link ("Skip to main content") is the first focusable element.
- `scroll-padding-top` keeps section headings from hiding under the sticky header.

## Language switching

1. `i18n.js` defines one dictionary per language with identical keys.
2. On load, `main.js` resolves the language from `localStorage` (`portfolio-lang`). If nothing is saved or the value is invalid, it uses Kazakh.
3. `applyLanguage(lang)`:
   - sets `textContent` of every `[data-i18n]` element, plus `alt` and `aria-label` for `[data-i18n-alt]` and `[data-i18n-aria]`;
   - sets `document.documentElement.lang` to `kk`, `ru` or `en`;
   - updates `document.title` and the meta description;
   - sets `aria-pressed="true"` only on the active button;
   - saves the choice.
4. Switching happens in place, without reload, so the scroll position is kept.

All files are UTF-8 (`<meta charset="utf-8">`), and the font Manrope supports the Kazakh Cyrillic letters ә ғ қ ң ө ұ ү һ і.

## Storage

- **Server:** static files only; there is no database (the MySQL database offered by InfinityFree is not used).
- **Browser:** two `localStorage` keys, `portfolio-lang` (`kk`, `ru` or `en`) and `portfolio-theme` (`light` or `dark`). The functions `safeGet` and `safeSet` wrap them in `try/catch`, so the site still works when storage is blocked: the choice is just not remembered.
- **Source and backup:** the GitHub repository is the master copy. `src/` is exactly what is uploaded to `htdocs`.

## Design decisions and trade-offs

### DD-01: one page with anchors instead of several pages

- **Decision:** all eight sections are on `index.html`.
- **Why:** one file to translate and test; the language switcher, header and footer exist once; the automated checker finds every `data-section` on one URL; it is fast on free hosting (one HTML request).
- **Trade-off:** the page is long, and sections have no titles or URLs of their own (only `#anchors`). If the site grows (blog, project pages), it would have to be split into pages with a shared header.

### DD-02: client-side translation with a JavaScript dictionary instead of three copies of the HTML

- **Decision:** one HTML file plus `i18n.js`, switched by JavaScript.
- **Alternatives:** `/kk/`, `/ru/` and `/en/` folders with three HTML files, or PHP includes on InfinityFree.
- **Why:** the structure is defined once, so translations cannot drift apart; switching is instant without reload; no server code.
- **Trade-off:** without JavaScript the visitor sees only Kazakh; search engines mainly index the Kazakh version; the URL does not contain the language, so you cannot share a link to the English version (the choice is remembered per browser instead).

### DD-03: plain static files instead of a framework and build step

- **Decision:** HTML, CSS and vanilla JS, no npm packages. When Bolt added a `package.json` for its own publishing, it was kept out of `src/`.
- **Why:** InfinityFree serves static files from `htdocs`; there is nothing to compile or update; there are no dependency vulnerabilities; the whole code can be read and explained.
- **Trade-off:** no components or templates, so repeated markup (cards) is written by hand. For a larger site a static site generator would save work.

### DD-04: contact only through GitHub, no form and no email

- **Decision:** contact is through the GitHub profile.
- **Why:** privacy (NFR-04); no backend, spam or input validation is needed; no personal email is exposed.
- **Trade-off:** less convenient for someone without a GitHub account, and messages are not private. An email address may be added later if the owner decides to publish one.

### DD-05: Google Fonts over HTTPS instead of self-hosted font files

- **Decision:** Manrope is loaded from `fonts.googleapis.com`.
- **Why:** less to upload, and the font is cached across sites.
- **Trade-off:** it is a third-party request, which the privacy statement should mention. If Google is unreachable, the site falls back to Segoe UI or the system font. Self-hosting the WOFF2 files would remove the external request.

## Reused components

No UI libraries, CSS frameworks or icon packs are used.

| Item | Where | Source and license |
|---|---|---|
| Manrope font | `index.html` `<link>` | Google Fonts, SIL Open Font License 1.1 |
| Inline SVG icons, KB avatar and favicon | `index.html`, `assets/favicon.svg` | Generated by Bolt.new for this project, simple shapes, no third-party icon set |
| Page code (HTML, CSS, JS) | `src/` | First version generated by Bolt.new from my prompt, then reviewed and edited by me |

The same list is in [`../LICENSES.md`](../LICENSES.md).
