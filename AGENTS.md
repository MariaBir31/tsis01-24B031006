# Agent instructions

## Scope
Personal website of Mariya Biryukova (KBTU TSIS #01). One page `src/index.html` + `src/404.html`. Static files only (InfinityFree free hosting: no Node, no build). Languages: kk, ru, en — all three must always be complete.

## Commands
- Preview: `cd src && python3 -m http.server 8000`
- Checks: `python3 docs/evidence/auto-check.py "$PWD/src" docs/evidence` (Playwright + Chromium)
- Deploy: upload contents of `src/` to InfinityFree `htdocs/`

## Conventions
- **Text only in `src/assets/js/i18n.js`.** Same keys in kk, ru, en. HTML uses `data-i18n="path"` and `data-i18n-attr="attr:path"`.
- Insert dynamic text with `textContent` / `createElement`; never `innerHTML`, never `eval`.
- Required markers must not be removed: `data-testid="lang-kk|lang-ru|lang-en"`, `data-testid="menu"`, `data-testid="snow-toggle"`, `data-testid="lamp-toggle"`, `data-testid="blind-box"`, `data-section="intro|education|subjects|activities|projects|plans|contact|privacy"`.
- Every `<img>` needs alt text in all three languages.
- All URLs and assets use `https://`. No new third-party scripts.
- Colours via CSS variables in `:root`. Respect `prefers-reduced-motion`.
- No sound before the visitor presses Play. No real album covers or other copyrighted artwork.
- No quotations from copyrighted books; no fan art of third-party characters.
- Every new light-coloured component needs a `.is-dim` style.
- Animations must be switchable or respect reduced motion (snow is off by default with reduced motion).
- Photos: own photos only, re-saved without EXIF; no other people without permission.
- Never commit secrets, passwords, phone, address, grades or documents.
- After changing CSS or JS, raise the `?v=N` number on its `<link>`/`<script>` in `index.html` so browsers load the new file instead of a cached one.
- Do not use symbols that iOS turns into emoji (for example ▶ U+25B6); use ► U+25BA.
- Small, meaningful commits (`feat:`, `fix:`, `docs:`, `test:`).

## Acceptance criteria
See `docs/requirements.csv` (AC-01…AC-20). Minimum before any commit:
- Language switch changes all text and `<html lang>`.
- No horizontal scroll at 375 px; menu button opens navigation.
- No console errors (except blocked network in offline sandboxes).
- Automated check script passes.

- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
