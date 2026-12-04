# Testing, security and quality

Traceability and results: [`tests.csv`](tests.csv) (57 tests) - every acceptance criterion (AC-01…AC-20) is mapped to at least one test.

## Traceability summary
| AC | Tests | Status (2026-12-05) |
|---|---|---|
| AC-01 | T-06, T-42 | PASS |
| AC-02 | T-01, T-02, T-19, T-27, T-37, T-51 | PASS |
| AC-03 | T-03 | PASS |
| AC-04 | T-04, T-05, T-20, T-35, T-43, T-49, T-53, T-55 | PASS |
| AC-05 | T-07, T-26, T-28, T-54 | PASS |
| AC-06 | T-13, T-36 | PASS |
| AC-07 | T-14 | PASS |
| AC-08 | T-15 | PASS |
| AC-09 | T-08, T-16, T-39, T-40, T-48, T-25 | PASS |
| AC-10 | T-11 | PASS |
| AC-11 | T-17 | PASS |
| AC-12 | T-18, T-56 | PASS |
| AC-13 | T-23, T-24, T-52 | PASS |
| AC-14 | T-29, T-33, T-57 | PASS after fix (T-33 FAIL, defect D-08, retest T-57 PASS) |
| AC-15 | T-30 | PASS |
| AC-16 | T-31, T-50 | PASS |
| AC-17 | T-32 | PASS |
| AC-18 | T-34 | PASS |
| AC-19 | T-41, T-47 | PASS |
| AC-20 | T-45, T-46 | PASS |

## Automated checks
Script: [`evidence/auto-check.py`](evidence/auto-check.py) (Python + Playwright, Chromium). It opens the page at 1440×900 and 375×812, switches all languages, checks `html lang`, `data-section` markers, alt text, meta tags, insecure assets, the player, language persistence, horizontal scrolling and the mobile menu. Run 2026-12-01 on local files: 13 of 14 checks PASS. The only failure was the Google Fonts request, because the test sandbox has no internet access; the fonts have system fallbacks. Results: `evidence/auto-results-2026-12-01.json`.

Accessibility audit with axe-core 4 (WCAG 2.1 AA): 0 violations on three page states (T-39, `evidence/axe-2026-12-04.json`). Lighthouse 13 on the same files served locally (T-22, 2026-12-05): Accessibility 100, Performance 99, Best practices 96, SEO 100 (`evidence/lighthouse-2026-12-05-local.json`). The public URL cannot be reached from the sandbox, so deployed checks were done by hand on real devices (run 10).

### Run 2 — 2026-12-03 (after label, covers and snow changes)
17 of 17 checks PASS, including new snow checks (toggle + persistence, reduced motion, pointer-events). The console check now ignores only the offline Google Fonts request. Results: `evidence/auto-results-2026-12-03.json`, shelf screenshot `evidence/shelf-covers-2026-12-03.png` (+ desktop-playing-2026-12-03.png, mobile-kk-hero-2026-12-03.png).

## Defects found and corrections
D-01 to D-12 were found in local testing (runs 1-9 below), D-13 to D-17 on the deployed site (run 10).

| ID | Found by | Defect | Fix | Retest |
|---|---|---|---|---|
| D-01 | T-07 screenshot | Photo label stretched the vinyl into an ellipse (img width/height attributes gave height 600 px) | `height: auto` on `.vinyl__label` | PASS |
| D-02 | T-12 full-page screenshot | Sections below the fold were empty: IntersectionObserver reveal kept them at opacity 0 | Replaced with CSS scroll-driven animation, `fill-mode: forwards` | PASS |
| D-03 | Visual review | Band names on the record shelf overlapped the wooden shelf | Shelf drawn as bottom border instead of background | PASS |
| D-04 | Visual review | Gallery photos missing on screenshot because of lazy loading | Removed `loading="lazy"` (only 4 small images) | PASS |
| D-05 | Mariya: "sound seems not to work" | Melody very quiet; energy mostly in deep bass that phone/laptop speakers cannot play; on iPhone Web Audio is muted by the silent switch | Louder chords/melody, bass +1 octave, higher master gain, default volume 75; `navigator.audioSession.type = "playback"` and silent-audio unlock for older iOS | T-26 PASS (levels measured); T-28 manual pending |
| D-06 | Grammar review (AI + me) | KK: wrong word "жауын" (rain) for snow, "сытырлы", compound "пластинкалар сөрем", missing subject in project text, etc.; RU: mixed "ты" and "вы"; EN: two prepositions | Corrected in i18n.js; key parity check | T-27 PASS |
| D-07 | Automated alt/images check | Empty `<img src="" alt="">` inside the lightbox dialog | Image element created only when a picture is opened | T-29 PASS |
| D-08 | Screenshot review (T-33) | Two drawings were exported under each other's names, so captions did not match pictures | Re-exported from the correct source files | T-57 PASS |
| D-09 | Mobile anchor test (T-06) failed after adding 9 books | On phones the book shelf made its grid column 509 px wide, so the whole page was zoomed out; the old check only read `scrollWidth`, which `overflow-x: clip` hid | `minmax(0, …)` grid columns + `min-width: 0`; check now also verifies `window.innerWidth` = 375 and lists wider elements | T-35 PASS |
| D-10 | Mariya | "Read my tracks" jumped to Track 02 Education and skipped Track 01 About me (link was not updated when About me was added) | Link now points to `#about` | T-42 PASS |
| D-11 | Device emulation (T-43) | iPad landscape (1080 px): nav items wrapped to a second line in KK/RU, and in RU the page became 1089 px wide (sideways scrolling) | Nav collapses into the menu button below 1180 px; hero/gallery breakpoints unchanged | T-43 PASS |
| D-12 | Mariya | Hints never appeared again after the first visit (shown-once flag), even when the lamp and snow had not been used | Each hint is shown until its control is used (separate flags) | T-47 PASS |

### Run 3 — 2026-12-04 (drawings, book shelf, blind box, lamp)
21 of 21 automated checks PASS (`evidence/auto-results-2026-12-04.json`).

### Run 4 — 2026-12-04 (About me, 9 books, 12 facts, static record shelf)
21 of 21 checks PASS after fixing D-09 (`evidence/auto-results-2026-12-04b.json`).

### Run 5 — 2026-12-04 (final content edits by Mariya)
New extracurricular list, motto under Plans, long dashes replaced with short ones in all site texts (27 in i18n.js, 4 in HTML/JS), record slides out further on hover. 21 of 21 checks PASS; visual check of shelf hover, plans and activities on screenshots.

### Run 6 - 2026-12-04 (record hover inside column, full proofreading)
Record disc measured at the end of the hover animation at 1280 px and 375 px: it stays inside its own column (T-36). Proofreading of every string in three languages: 19 corrections (T-37). 21 of 21 automated checks PASS.

### Run 7 - 2026-12-04 (Mariya's edits: name, plans label, hints, button target)

Hint bubbles (FR-20): first version overlapped on desktop (found on screenshot), fixed; T-41 PASS. axe-core: still 0 violations. 21/21 automated checks PASS.

### Run 8 - 2026-12-04 (tablet and phone sizes)

Note: Safari's engine (WebKit) could not be installed in the sandbox, so real iPhone/iPad checks on the deployed site stay as manual tests T-16, T-20, T-21.

### Run 9 - 2026-12-04 (final local release candidate)
Blind box reduced to 8 facts at Mariya's request; room gallery order changed (dark turntable photo in the middle). 21/21 automated checks PASS, axe-core 0 violations on three page states (`evidence/axe-2026-12-04-final.json`), 229 i18n keys identical in KK/RU/EN (T-50, T-51). Remaining tests need the deployed site or another person: T-14, T-15 (form hidden, no e-mail), T-16-T-22, T-28.

### Run 10 - 2026-12-04/05 (deployed site, real phones)
The site was uploaded to InfinityFree and tested on real devices: Mac Safari, iPhone Safari, iPhone Telegram in-app browser, Android Chrome (another student), a laptop (K.). Defects found on the deployed site:

| ID | Found by | Defect | Correction | Verified |
|---|---|---|---|---|
| D-13 | Mariya, iPhone | In the one-column layout (phones, tablets) the hanging lamp covered the "Read my tracks" button. Local tests only checked horizontal scrolling, not overlap | `.deck { margin-top: 5rem }` below 980 px; new overlap measurement | T-53 PASS |
| D-14 | Mariya, iPhone | iOS drew the play symbol ▶ (U+25B6) as a blue emoji square | First tried the text variation selector U+FE0E | not enough, see D-15 |
| D-15 | Mariya, iPhone | After uploading the fixes the phone still showed the old style and the emoji: the in-app browser kept cached CSS/JS, and U+FE0E was ignored | Asset links get a version (`style.css?v=4` etc.); icon changed to ► U+25BA, which iOS never shows as emoji; rule added to AGENTS.md | T-54 PASS |
| D-16 | Students on iPhone and Android | Book titles slipped off the spines, the first book was cut off by the sideways-scrolling shelf | Below 760 px the books wrap onto two shelves (no sideways scroll), smaller spine font, text clipped inside the spine | T-55 PASS |
| D-17 | Mariya (request after D-16) | Titles and authors crossed the gold bands on the spines: bands were at 8 %/92 % of the height while the text padding was fixed | Bands at a fixed 12-15 px from each end, 20 px text padding, slightly taller spines; check script loads the real Cormorant Garamond font | T-55 PASS |

Lesson: emulation in Chromium did not show D-13 to D-16; only real phones did. The measuring scripts written for D-13 and D-16/17 are kept so the problems cannot come back unnoticed.

### Run 11 - 2026-12-05 (links, keyboard, Lighthouse)
Project and contact links checked in all three languages (T-14, T-15): all `https://`, open in a new tab with `rel="noopener noreferrer"`, both GitHub repositories exist; no e-mail address or phone number anywhere in the page text. Keyboard walk-through automated (T-16, `evidence/keyboard-check.py`): skip link first, 42/42 controls reachable, focus always visible. Lighthouse on the local files (T-22): Accessibility 100, Performance 99, Best practices 96, SEO 100.

## Manual user testing (with another person)
**Tester 1:** K., friend, student (first initial only, privacy). **Device:** laptop. **Date:** 2026-12-04. **Site:** deployed https://masha-records.free.nf.
Mariya sent the link with five tasks/questions (switch KK/RU/EN; is it clear how to start the music, is there sound; do the menu and section links work; is anything broken or unclear; what do you like / would change). K.'s answers (translated from Russian):
1. Yes, the language switch works.
2. Everything is clear, the sound is great.
3. The menu works.
4. Everything works.
5. Likes the background music, the design, the easy interface and the interactive parts.

**Testers 2-3:** other students who opened the link on an iPhone and on an Android phone (names not recorded). They reported that the book titles "slipped" on the spines. This became D-16 (and D-17 for the gold bands); both were fixed and re-checked (T-55).

What was hard: nothing for the laptop tester; on phones only the book shelf. The screenshot of K.'s Telegram answer is not committed because it shows her name and profile photo (public repository); the answer is copied above.

## Security and dependability review
| Topic | Status |
|---|---|
| HTTPS | Free subdomain is covered by InfinityFree's system-wide certificate; `.htaccess` redirects HTTP → HTTPS (T-18 PASS on the deployed site); all assets and links use https:// (T-11 PASS) |
| Input validation | Form checks required fields, e-mail format, length 10–1000; maxlength in HTML; values only go into an encoded mailto link |
| XSS | All dynamic text uses `textContent`; no `innerHTML`, no `eval` |
| Secret handling | No API keys, passwords or FTP data in the repo; `.gitignore` not needed because no secrets exist locally |
| Authentication | Not used (no private content) |
| Graceful failure | No Web Audio → message; storage blocked → language not remembered but site works; no JS → `<noscript>` message; wrong URL → 404 page |
| Headers | nosniff, Referrer-Policy, X-Frame-Options, Permissions-Policy, Content-Security-Policy (also as meta tag, verified T-38), no directory listing; HSTS deliberately not used (R-06) |
| Backup | Source in public GitHub repository + tag v1.0 + local copy |
