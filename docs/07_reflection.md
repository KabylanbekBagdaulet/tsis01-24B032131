# Reflection (400-600 words)

## From first prompt to launch

I started by reading the task and writing the requirements before I touched any code. I wanted to know exactly what the site needed:
- eight sections;
- three languages;
- the `data-testid` and `data-section` markers;
- HTTPS hosting.

With help from Claude I turned this into one detailed prompt for Bolt.new. Claude asked me for my real facts instead of filling the gaps itself, and I put a "do not invent anything" rule into the prompt.

Bolt produced a working static site in one attempt: all sections, a language switcher, a mobile menu and a dark theme. The first surprise came when I clicked Publish in Bolt. It failed because a static site has no build output, and Bolt "fixed" it by adding a dummy build script. I did not use Bolt's hosting. I copied only the real site files to `src/` and uploaded them to InfinityFree.

The second surprise was the content. Bolt's own summary said it used only my facts, but it wrote that I play for the university volleyball team and that my school had a maths focus. Neither is true. It also used a wrong Kazakh word for hobbies and loaded a preview image from bolt.new. I fixed these in all three languages and replaced the generic subject list with the six courses from my real timetable.

Deployment took longer than coding. The new subdomain did not open for about 30 minutes because of DNS, and Edge needed its DNS cache cleared even after Chrome already worked.

## What I verified

I did not want to trust the AI's "everything works", so every claim in my documents has a test or a file behind it. 20 tests are recorded in `tests.csv` and cover every acceptance criterion:
- automated browser checks;
- Lighthouse (99 / 100 / 100 / 100);
- HTML validation with 0 errors;
- a secret scan;
- checks on the hosted site.

I tested the site on my phone and in Edge, and another person, Didar, tested it on his phone. The agentic review found real problems the tests had missed: untranslated `aria-label`s, outdated Kazakh fallback text, a theme flash and a missing link to the privacy section. I accepted six suggestions, corrected one (I chose to mention Google Fonts in the privacy text instead of self-hosting the font) and rejected two (an `.htaccess` redirect that a `.app` domain does not need, and minification that would make the code harder to read).

## Remaining limitations

- InfinityFree's bot check needs JavaScript and cookies, so some tools cannot read the site.
- Without JavaScript the page is only in Kazakh, and the language is not part of the URL.
- After an update, returning visitors may see cached old scripts until they reload.
- The Kazakh text was reviewed by me and one tester, but not by a professional editor.
- The course descriptions are short summaries, not official syllabus text.

## Next improvement

1. Add version numbers to the CSS and JS links so that updates appear without a hard reload.
2. Self-host the Manrope font to remove the last external request.
3. Give each language its own URL (for example `?lang=en`) so a specific version can be shared.

The main lesson for me: vibe-coding is fast for the first version, but the time goes into checking it. The AI wrote confident summaries that were not fully true. Requirements, tests and my own review are what made the site trustworthy.
