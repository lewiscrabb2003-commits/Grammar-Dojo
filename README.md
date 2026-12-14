# Grammar Dojo

A free grammar, punctuation and spelling game for primary pupils in Years 1 to 6, linked to the national curriculum for English.

## What's here

| File | What it is |
|---|---|
| `index.html` | Home page |
| `play/index.html` | The game (everything is in this one file) |
| `teachers.html` | Guide for teachers, with every topic by year |
| `privacy.html` | Privacy information (with a section for children) |
| `terms.html`, `accessibility.html`, `credits.html` | Terms of use, accessibility statement, credits and licences |
| `fonts/` | The two fonts, stored on the site, with their SIL Open Font Licence files |
| `site.css` | Styles for the website pages |
| `manifest.webmanifest`, `sw.js`, `icon-*.png` | Let the game be installed like an app and work offline |

## Updating

Ask Claude in a chat that has this repository attached. Changes are published automatically by GitHub Pages within a couple of minutes.

When files change, the `VERSION` in `sw.js` should be bumped so installed copies pick up the update.

## Before publishing
1. Build the game into `play/index.html` (and `preview/index.html`) from the source.
2. Run `python3 tools/check.py <the build>` **before** the security policy is added – it checks every question, every character and item drawing, and plays a few rounds. Only go on if it says ALL CHECKS PASSED.
3. Add the security policy: `python3 tools/csp.py play/index.html preview/index.html` and `python3 tools/sitecsp.py`.
4. Run `python3 tools/sitecheck.py` – it refuses to pass while any page still has a gap to fill in (GAP_…), loads Google Fonts, has an out-of-date security hash, offers pupil logins, or shows an email address Cloudflare would scramble.
5. Set `VERSION` in `sw.js`, then publish.

Owner details (who runs it, contact email, lawful basis) are filled in on every page with `python3 tools/fillgaps.py --who "…" --email "…" --basis "…"`.

## Ownership
© the owner named on the website's credits page. All rights reserved, except the fonts (SIL Open Font Licence, see `fonts/`) and the curriculum objectives (Crown copyright, Open Government Licence v3.0). The code being public does not give permission to copy or reuse it.
