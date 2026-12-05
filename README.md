# Grammar Dojo

A free grammar, punctuation and spelling game for primary pupils in Years 1 to 6, linked to the national curriculum for English.

## What's here

| File | What it is |
|---|---|
| `index.html` | Home page |
| `play/index.html` | The game (everything is in this one file) |
| `teachers.html` | Guide for teachers, with every topic by year |
| `privacy.html` | Privacy information |
| `site.css` | Styles for the website pages |
| `manifest.webmanifest`, `sw.js`, `icon-*.png` | Let the game be installed like an app and work offline |

## Updating

Ask Claude in a chat that has this repository attached. Changes are published automatically by GitHub Pages within a couple of minutes.

When files change, the `VERSION` in `sw.js` should be bumped so installed copies pick up the update.

## Before publishing
Run `python3 tools/check.py` – it checks every question, every character/item drawing and plays a few rounds. Only push if it says ALL CHECKS PASSED.
