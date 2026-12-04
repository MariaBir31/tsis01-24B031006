# Software design

Diagrams (editable Mermaid source and SVG wireframes) are in [`diagrams/`](diagrams/):
- `sitemap.mmd` — sitemap
- `wireframe-desktop.svg`, `wireframe-mobile.svg` — low-fidelity wireframes
- `sequence-language-switch.mmd` — **sequence diagram** (language switch and play)
- `use-case.mmd` — use-case overview
- `components.mmd` — **component diagram**

## Concept
"Masha·Records" — a lamp-lit record room. The home section is a turntable with a "Masha·Records" label (my photo was removed from the label on 2026-12-03), a pendant lamp and two knobs. Every content section is a "track" (Track 01 About me … Track 07 Contact). Colours: burgundy, brown, gold and cream, like warm lamp light, not too dark.

## Architecture
Static front-end, no build step, no framework. Files in `src/` are uploaded as-is to InfinityFree `htdocs`.

| File | Responsibility |
|---|---|
| `index.html` | Semantic structure (header, nav, main, section, footer), `data-section` and `data-testid` markers, `data-i18n` keys |
| `assets/js/i18n.js` | **All content** in kk/ru/en + `SITE_CONFIG` (links, e-mail) |
| `assets/js/app.js` | Language selection and rendering, lists, gallery and lightbox, book shelf, blind box, lamp (dim mode), hints, mobile menu, active nav, form validation (form hidden) |
| `assets/js/player.js` | Web Audio synthesizer, three moods, vinyl crackle, scratch sound, play/pause/lift-needle states, spectrum canvas, iOS silent-switch unlock |
| `assets/js/snow.js` | Optional snowfall on a fixed canvas, toggle button, remembers choice |
| `assets/css/style.css` | Theme, layout, responsive rules, animations, reduced-motion |
| `404.html` | Error page (three languages) |
| `.htaccess` | HTTPS redirect, `ErrorDocument 404`, UTF-8, security headers, no directory listing |

## Navigation
Sticky top bar with links to every section (anchors); the logo links to the top (the separate "Home" link was replaced by "About me" on 2026-12-04). Below 1180 px (changed after D-11) the links move into a menu opened by the button `data-testid="menu"`; the language buttons stay visible at all widths. A skip link goes to `#main`. The active section is highlighted (`aria-current`).

## Language switching
1. On load `pickInitialLang()` chooses: `?lang=` parameter → saved choice in `localStorage` → browser language → English.
2. `applyLang(lang)` sets `<html lang>`, `document.title`, meta description, replaces the text of every `[data-i18n]` element and every `[data-i18n-attr]` attribute (alt, aria-label), and re-renders lists (subjects, hobbies, shelf, gallery, projects, plans).
3. The choice is saved in `localStorage` (inside try/catch) and in the URL (`?lang=kk`), so a link keeps the language.
All text is inserted with `textContent`, never `innerHTML`.

## Storage approach
No database and no server storage. Content is a JavaScript object in `i18n.js`; only small preferences are stored in the visitor's browser (`localStorage`: language, lamp on/off, snow on/off, which hints were used), always inside try/catch. The contact form sends nothing to a server.

## Design decisions and trade-offs
| # | Decision | Alternatives | Trade-off |
|---|---|---|---|
| DD-01 | **One page + JS dictionary** for three languages | Three separate HTML folders (/kk, /ru, /en) | ✔ One structure, no duplicated HTML, consistent translations, instant switch. ✘ Text needs JavaScript; search engines see English HTML by default. Mitigated with `<noscript>` notice and `?lang=` links. |
| DD-02 | **Music generated with Web Audio API** instead of MP3 files | Free CC0 tracks; embedding real songs | ✔ No copyright issues, no large files, sound reacts to mood. ✘ Sounds simpler than a real recording; old browsers without Web Audio get a message instead. |
| DD-03 | **Vanilla HTML/CSS/JS, no framework** | Next.js/React (used in my Landing Studio), Bootstrap | ✔ Works on InfinityFree as plain files, tiny size, easy to explain every line. ✘ Lists are rendered by hand-written DOM code. |
| DD-04 | **Form opens mailto: instead of sending from server** | PHP `mail()`, third-party form service | ✔ No secrets, no stored data, nothing to break on free hosting. ✘ Visitor needs a mail app. |
| DD-05 | **CSS scroll-driven reveal animation** (`animation-timeline: view()`) | IntersectionObserver hiding elements | ✔ Content is never hidden if the feature is missing (found during testing, defect D-02). ✘ Animation only in browsers that support it. |

| DD-06 | **Original CSS covers on the record shelf** instead of real album covers | Downloaded album artwork; photos of my own vinyl sleeves | ✔ No copyright risk on a public site, colours match the brown/burgundy theme, tiny size. ✘ Visitors do not see the real albums; band names are given as text. |
| DD-07 | **Snowfall on a canvas with a toggle**, off by default (changed 2026-12-04: the visitor turns it on for a "wow" moment; storage key renamed to `site-snow-v2` so old choices do not override the new default) | CSS-only falling elements; GIF background | ✔ One small script, smooth, can be switched off, does not block clicks, pauses when the tab is hidden. ✘ Uses some CPU on old phones (number of flakes scales with screen width). |
| DD-08 | **Plain vinyl label "Masha·Records"** instead of my photo (changed 2026-12-03 at my request) | Keep the selfie on the label | ✔ Cleaner look, less personal data on the first screen. ✘ The first screen has no photo of me; my photo stays in the gallery. |

| DD-09 | **Short lines written by me on the book shelf** instead of quotations | Quotes from the books | ✔ No copyright problem: Bulgakov, Remarque and Bradbury texts and all Russian translations are still protected; my own lines also say why I like the book. ✘ No famous quotes on the site. |
| DD-10 | **Only my original drawings in the gallery**; fan art of film/cartoon characters left out | Show all 7 drawings | ✔ Characters (Studio Ghibli, Marvel/Sony, Moomins) belong to their owners; originals carry no third-party rights. ✘ Three good drawings are not shown. |
| DD-11 | **Book spines and blind box drawn in CSS**, no cover images | Publisher cover photos | ✔ Fits the palette, no publisher artwork. ✘ Covers are not recognisable at a glance; titles are written on the spines. |
| DD-12 | **Lamp toggles a dim colour mode via one `is-dim` class on `<html>`** | Separate dark stylesheet; `prefers-color-scheme` only | ✔ One small set of CSS overrides, the visitor decides, fits the "lamp-lit room" concept. ✘ Must remember to add a dim style for every new light component. |

| DD-13 | **About me section with my selfie**, moved out of the room gallery | Keep only facts in the blind box | ✔ More personal text, gallery title "From my room" now matches its photos. ✘ One more nav item; "Home" link removed to keep the bar on one line. |
| DD-14 | **Record shelf only animates on hover**, no longer changes music (my decision) | Click changes mood | ✔ Simpler, no surprise sound. ✘ Mood is changed only in the player console. |

| DD-15 | **Hint bubbles shown until the control is used** (first version: only once; changed after D-12) | Show once; permanent help text; no hints | ✔ Visitors who missed the hint see it again; once they have used the lamp or snow, the hint stops. ✘ A visitor who never uses them sees the small hint on every visit for 9 s. |

| DD-16 | **Scratch = synthesized noise and a sawtooth through a band-pass filter that follows the drag speed**, music ducked while scratching | Change the playback rate of the music | ✔ Works with our live-synthesized music (there is no recording to speed up), small code. ✘ It imitates a scratch rather than really rewinding the song. |
| DD-17 | **`touch-action: none` on the record** so a finger can turn it | Normal touch scrolling | ✔ Scratching works on phones and tablets. ✘ On a phone the page cannot be scrolled by starting the swipe on the record; the rest of the screen scrolls normally. |
| DD-18 | **Hints made small and translucent** after Mariya's feedback (they looked too large) | Large bouncing bubbles; permanent help text | ✔ Less distracting, same discoverability; the console also has a short permanent line about the controls. ✘ Easier to overlook. |
| DD-19 | **Books wrap onto two shelves on phones** (below 760 px; after D-16) and the gold bands sit a fixed 12-15 px from the spine ends (D-17) | One shelf with sideways scrolling; smaller font only | ✔ No cut-off book, no hidden scroll, every title stays between the bands (checked by script). ✘ The shelf is taller on phones. |
| DD-20 | **Version numbers on CSS/JS links** (`style.css?v=4`) instead of relying on the browser cache (after D-15) | Ask visitors to reload; server cache headers | ✔ Every upload is seen at once, even in Telegram's in-app browser. ✘ The number must be raised by hand after each change (rule in AGENTS.md). |

## Reuse and licenses
No third-party JavaScript or CSS libraries. Reused: Google Fonts (OFL 1.1). Everything is listed in [LICENSES.md](../LICENSES.md).
