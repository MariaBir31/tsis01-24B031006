# Testing, security and quality

Traceability and results: [`tests.csv`](tests.csv) — every acceptance criterion (AC-01…AC-12) is mapped to at least one test.

## Traceability summary
| AC | Tests | Status (2026-12-01) |
|---|---|---|
| AC-01 | T-06 | PASS (local) |
| AC-02 | T-01, T-02, T-19 | PASS local; T-19 after deployment |
| AC-03 | T-03 | PASS |
| AC-04 | T-04, T-05, T-20 | PASS local; T-20 manual pending |
| AC-05 | T-07 | PASS (after fix D-01) |
| AC-06 | T-13 | pending |
| AC-07 | T-14 | pending (deployed) |
| AC-08 | T-15 | blocked: public e-mail not chosen |
| AC-09 | T-08, T-16 | T-08 PASS; T-16 pending |
| AC-10 | T-11 | PASS |
| AC-11 | T-17 | pending (deployed) |
| AC-12 | T-18 | pending (deployed) |

## Automated checks
Script: [`evidence/auto-check.py`](evidence/auto-check.py) (Python + Playwright, Chromium). It opens the page at 1440×900 and 375×812, switches all languages, checks `html lang`, `data-section` markers, alt text, meta tags, insecure assets, the player, language persistence, horizontal scrolling and the mobile menu. Run 2026-12-01 on local files: 13 of 14 checks PASS. The only failure was the Google Fonts request, because the test sandbox has no internet access; the fonts have system fallbacks. Results: `evidence/auto-results-2026-12-01.json`.

Accessibility audit with axe-core 4 (WCAG 2.1 AA): 0 violations on three page states (T-39, `evidence/axe-2026-12-04.json`). Planned after deployment: same scripts against the public URL, Lighthouse audit (T-22).

### Run 2 — 2026-12-03 (after label, covers and snow changes)
17 of 17 checks PASS, including new snow checks (toggle + persistence, reduced motion, pointer-events). The console check now ignores only the offline Google Fonts request. Results: `evidence/auto-results-2026-12-03.json`, shelf screenshot `evidence/shelf-covers-2026-12-03.png` (+ desktop-playing-2026-12-03.png, mobile-kk-hero-2026-12-03.png).

## Defects found and corrections
| ID | Found by | Defect | Fix | Retest |
|---|---|---|---|---|
| D-01 | T-07 screenshot | Photo label stretched the vinyl into an ellipse (img width/height attributes gave height 600 px) | `height: auto` on `.vinyl__label` | PASS |
| D-02 | T-12 full-page screenshot | Sections below the fold were empty: IntersectionObserver reveal kept them at opacity 0 | Replaced with CSS scroll-driven animation, `fill-mode: forwards` | PASS |
| D-03 | Visual review | Band names on the record shelf overlapped the wooden shelf | Shelf drawn as bottom border instead of background | PASS |
| D-04 | Visual review | Gallery photos missing on screenshot because of lazy loading | Removed `loading="lazy"` (only 4 small images) | PASS |
| D-05 | Mariya: "sound seems not to work" | Melody very quiet; energy mostly in deep bass that phone/laptop speakers cannot play; on iPhone Web Audio is muted by the silent switch | Louder chords/melody, bass +1 octave, higher master gain, default volume 75; `navigator.audioSession.type = "playback"` and silent-audio unlock for older iOS | T-26 PASS (levels measured); T-28 manual pending |
| D-06 | Grammar review (AI + me) | KK: wrong word "жауын" (rain) for snow, "сытырлы", compound "пластинкалар сөрем", missing subject in project text, etc.; RU: mixed "ты" and "вы"; EN: two prepositions | Corrected in i18n.js; key parity check | T-27 PASS |

### Run 3 — 2026-12-04 (drawings, book shelf, blind box, lamp)
21 of 21 automated checks PASS (`evidence/auto-results-2026-12-04.json`).

| D-07 | Automated alt/images check | Empty `<img src="" alt="">` inside the lightbox dialog | Image element created only when a picture is opened | T-29 PASS |
| D-08 | Screenshot review (T-33) | Two drawings were exported under each other's names, so captions did not match pictures | Re-exported from the correct source files | T-33 retest PASS |

### Run 4 — 2026-12-04 (About me, 9 books, 12 facts, static record shelf)
21 of 21 checks PASS after fixing D-09 (`evidence/auto-results-2026-12-04b.json`).

| D-09 | Mobile anchor test (T-06) failed after adding 9 books | On phones the book shelf made its grid column 509 px wide, so the whole page was zoomed out; the old check only read `scrollWidth`, which `overflow-x: clip` hid | `minmax(0, …)` grid columns + `min-width: 0`; check now also verifies `window.innerWidth` = 375 and lists wider elements | T-35 PASS |

### Run 5 — 2026-12-04 (final content edits by Mariya)
New extracurricular list, motto under Plans, long dashes replaced with short ones in all site texts (27 in i18n.js, 4 in HTML/JS), record slides out further on hover. 21 of 21 checks PASS; visual check of shelf hover, plans and activities on screenshots.

### Run 6 - 2026-12-04 (record hover inside column, full proofreading)
Record disc measured at the end of the hover animation at 1280 px and 375 px: it stays inside its own column (T-36). Proofreading of every string in three languages: 19 corrections (T-37). 21 of 21 automated checks PASS.

### Run 7 - 2026-12-04 (Mariya's edits: name, plans label, hints, button target)
| D-10 | Mariya | "Read my tracks" jumped to Track 02 Education and skipped Track 01 About me (link was not updated when About me was added) | Link now points to `#about` | T-42 PASS |

Hint bubbles (FR-20): first version overlapped on desktop (found on screenshot), fixed; T-41 PASS. axe-core: still 0 violations. 21/21 automated checks PASS.

### Run 8 - 2026-12-04 (tablet and phone sizes)
| D-11 | Device emulation (T-43) | iPad landscape (1080 px): nav items wrapped to a second line in KK/RU, and in RU the page became 1089 px wide (sideways scrolling) | Nav collapses into the menu button below 1180 px; hero/gallery breakpoints unchanged | T-43 PASS |

Note: Safari's engine (WebKit) could not be installed in the sandbox, so real iPhone/iPad checks on the deployed site stay as manual tests T-16, T-20, T-21.

| D-12 | Mariya | Hints never appeared again after the first visit (shown-once flag), even when the lamp and snow had not been used | Each hint is shown until its control is used (separate flags) | T-47 PASS |

### Run 9 - 2026-12-04 (final local release candidate)
Blind box reduced to 8 facts at Mariya's request; room gallery order changed (dark turntable photo in the middle). 21/21 automated checks PASS, axe-core 0 violations on three page states (`evidence/axe-2026-12-04-final.json`), 229 i18n keys identical in KK/RU/EN (T-50, T-51). Remaining tests need the deployed site or another person: T-14, T-15 (form hidden, no e-mail), T-16-T-22, T-28.

## Manual user testing (with another person)
_To be done:_ name/role of tester (first name only or "classmate"), device, tasks given (find education, switch to Kazakh, play the record, open a project), what was hard, defects, corrections.

## Security and dependability review
| Topic | Status |
|---|---|
| HTTPS | `.htaccess` redirects HTTP → HTTPS; all assets and links use https:// (T-11 PASS); deployed check T-18 pending |
| Input validation | Form checks required fields, e-mail format, length 10–1000; maxlength in HTML; values only go into an encoded mailto link |
| XSS | All dynamic text uses `textContent`; no `innerHTML`, no `eval` |
| Secret handling | No API keys, passwords or FTP data in the repo; `.gitignore` not needed because no secrets exist locally |
| Authentication | Not used (no private content) |
| Graceful failure | No Web Audio → message; storage blocked → language not remembered but site works; no JS → `<noscript>` message; wrong URL → 404 page |
| Headers | nosniff, Referrer-Policy, X-Frame-Options, Permissions-Policy, Content-Security-Policy (also as meta tag, verified T-38), no directory listing; HSTS deliberately not used (R-06) |
| Backup | Source in public GitHub repository + tag v1.0 + local copy |
