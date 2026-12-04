# Agentic code review

**Date:** 2026-12-04 · **Agent:** Claude (claude.ai agent workspace), model Claude Opus 5.5 · **Exchange:** [ai/exchange-10.md](../ai/exchange-10.md)

**Scope given to the agent (context engineering):** files in `src/` (index.html, 404.html, .htaccess, assets/css/style.css, assets/js/app.js, player.js, snow.js, i18n.js); requirements `docs/requirements.csv` (FR-01–FR-19, NFR-01–NFR-08, AC-01–AC-18); four review areas (requirements, security, accessibility, maintainability); constraints: static InfinityFree hosting, no build, no frameworks, all text only in i18n.js, `data-testid` / `data-section` markers must not change.

**Method:** manual reading of all files; `grep` for unsafe APIs and secrets; automated accessibility audit with **axe-core 4** (WCAG 2.0/2.1 A + AA + best practices) on three states (desktop EN, mobile 375 px KK, dim mode RU); the existing Playwright check (21 checks); verification of every important finding on a local HTTP server before and after the change.

## Decisions

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
|---|---|---|---|---|
| R-01 | `aria-label` values "Main" (nav) and "Turntable" (deck) are English in all languages; the deck is a plain `<div>`, where `aria-label` is ignored by screen readers. Translate the labels and give the deck `role="group"`. | accepted | Verified: labels stayed English after switching to KK; ARIA 1.2 does not allow names on generic elements. NFR-02 and AC-02 (all text in the chosen language). | `fbc0866`; `index.html`, `i18n.js` (`ui.navLabel`, `ui.deckLabel`); HTTP check: nav label "Негізгі навигация" in KK |
| R-02 | `Player.playMood()` is dead code since FR-10 changed (records no longer change the music). Remove it. | accepted | Verified with `grep`: no caller left. Dead public API confuses future changes (maintainability, NFR-06). | `fbc0866`; `player.js`; 21/21 automated checks PASS (`evidence/auto-results-2026-12-04c.json`) |
| R-03 | When the mobile menu is closed with Escape, focus stays on a hidden link. Return focus to the menu button. | accepted | Verified: after Escape `document.activeElement` was inside the hidden nav. Keyboard users lost their place (NFR-02, AC-09). | `fbc0866`; `app.js`; HTTP check: `aria-expanded=false`, focus on `data-testid="menu"` |
| R-04 | Add a Content-Security-Policy header in `.htaccess` to limit XSS damage. | corrected | Verified before applying: (1) `404.html` used an inline `<style>`, which a strict CSP would block; (2) a header from `.htaccess` cannot be tested locally. Correction: moved 404 styles to `assets/css/404.css`, added the same policy as `<meta http-equiv>` in both pages (testable) **and** as a header (adds `frame-ancestors`). Policy allows only own files, Google Fonts and `blob:` audio (iOS unlock). | `fbc0866`; `.htaccess`, `index.html`, `404.html`, `assets/css/404.css`; HTTP check: injected inline script **not executed**, CSP violation reported, site/player/blind box still work; axe could only run with `bypass_csp` (proof the policy is active) |
| R-05 | Make record-shelf items focusable (`tabindex="0"`) so keyboard users can trigger the slide-out. | rejected | The slide-out is purely decorative; genre and band names are already plain readable text. Five extra tab stops without any function would make keyboard navigation slower. WCAG 2.1.1 requires keyboard access to *functionality*, not to hover decoration. axe: 0 violations. | `evidence/axe-2026-12-04.json`; DD-14 in 03_design.md |
| R-06 | Add `Strict-Transport-Security` (HSTS) to force HTTPS in browsers. | rejected | The certificate is not under Mariya's control: free subdomains use InfinityFree's shared system-wide certificate (checked at deployment, `evidence/deploy-ssl-system-cert.png`). If it ever fails or lapses, HSTS would lock all visitors out (browsers refuse any bypass). The `.htaccess` 301 redirect to HTTPS already protects visitors. To be reconsidered with an own, auto-renewing certificate. | `.htaccess` (HTTPS redirect kept); T-18 PASS on the deployed site |
| R-07 | Contact form is hidden because no public e-mail is configured, so FR-08 / AC-08 are not fully met. | deferred (owner decision) | Needs a public e-mail. On 2026-12-05 Mariya decided to keep only the GitHub and Instagram links (a clear contact method without exposing an e-mail); the form code stays ready (`SITE_CONFIG.contactEmail`) and is listed as a known limitation. | `i18n.js` `SITE_CONFIG`; T-15 (not run, form hidden); `submission.json` known_limitations |

**Totals:** 3 accepted, 1 corrected, 2 rejected, 1 deferred.

## Checked without findings
- **XSS:** all dynamic text is inserted with `textContent` / `createElement`; `grep` for `innerHTML` and `eval(` in all JS files: 0 results. The `?lang=` parameter is checked against the whitelist `kk, ru, en`.
- **Secrets:** `git grep` for password/token/api key/secret/ftp in `src/`: no matches (one binary false positive in a JPEG). Hosting username and password are not stored anywhere in the repository.
- **Storage:** every `localStorage` call is wrapped in `try/catch` (works when storage is blocked).
- **HTTPS assets:** no `http://` URLs (automated check T-11).
- **Accessibility (axe-core 4, WCAG 2.1 AA):** 0 violations on desktop EN (47 rules passed), mobile KK (48 passed), dim mode RU (47 passed) - `evidence/axe-2026-12-04.json`, script `evidence/axe-check.py`.
- **Reduced motion:** snow off by default, CSS animations disabled, blind-box shake skipped.
- **Requirements:** every FR/NFR checked against the code; all ACs have tests (`tests.csv`); remaining gaps at review time were deployment-dependent (T-14, T-16–T-22) and R-07; T-17–T-21 were done after deployment (`04_testing.md`, run 10).

## Overall evaluation of AI use
- **Tool:** Claude (claude.ai, agent workspace), model Claude Opus 5.5, used for planning, code, tests, documentation and deployment help; 22 exchanges are kept in `ai/` with the exact prompt and the complete response. `03_AI_Evidence.pdf` prints 10 of them in full (all six stages) and lists the other 12.
- **What worked well:** fast first version from a detailed context (brief, template, my answers and photos); the AI ran its own checks (Playwright, axe-core, Lighthouse, measuring scripts) and kept requirements, tests and documents in sync.
- **What I had to catch myself:** the wrong target of "Read my tracks" (D-10), hints that never came back (D-12), quiet sound on my iPhone (D-05), and all problems that only real phones showed (D-13 to D-17). The AI also guessed wrong about the FTP error; the fix came from the teacher's article.
- **What I rejected or changed:** HSTS and keyboard stops on decorative records (R-05, R-06), the CSP suggestion was corrected (R-04); I refused real album covers, song files, book quotes and fan art because of copyright, and removed my photo from the vinyl label.
- **Rules I followed:** no secrets or private data in prompts that end up in the repository; screenshots with other people's names are not committed; every important AI claim was checked by a test or on my devices.
