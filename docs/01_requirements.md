# Requirements baseline

Full list with stable IDs: [`requirements.csv`](requirements.csv) (21 FR, 8 NFR, 8 US, 20 AC; FR-13 to FR-21 and AC-13 to AC-20 were added in iteration 2).

## Target audience
- **Course teacher** (KBTU Software Engineering) who grades TSIS #01.
- **Fellow students and friends** who want to know what I study and what I like.
- **Future employers / internship recruiters** (banking and fintech IT) who look at my skills and projects.
- Visitors who read **Kazakh, Russian or English**, on a phone or on a laptop.

## User goals
- Quickly find my education at KBTU, major and previous school.
- Read about completed subjects, hobbies, achievements, projects and future plans in their own language.
- Contact me without seeing private data.
- Enjoy the site: the music turntable shows my personality (vinyl and figurine collecting).

## Scope
One-page static website (HTML, CSS, vanilla JavaScript) with sections: intro, education, subjects, activities, projects, plans, contact, privacy; a 404 page; a virtual turntable that plays an original Web Audio melody; three languages; deployment on InfinityFree over HTTPS.

## Constraints
- Free InfinityFree hosting and free subdomain only; nothing is bought.
- Static files only (no database, no server mail: InfinityFree free plan does not send mail reliably).
- Deadline: 6 December 2026, 23:59 (UTC+5).
- Public GitHub repository: no secrets and no private data.
- Individual work with an AI assistant (Claude, claude.ai); every line must be understood and checked by me.

## Risks
| ID | Risk | Mitigation |
|---|---|---|
| RK-01 | Oversharing personal data | Content classified in 02_content_privacy.md; no phone, address, grades; photo metadata stripped |
| RK-02 | Copyright (music, album covers) | Music is generated in code; album covers cropped out of photos; no song files |
| RK-03 | Wrong Kazakh translation | I review all KK text myself and ask a Kazakh-speaking classmate |
| RK-04 | AI writes false claims | Every subject/achievement text checked by me against real facts |
| RK-05 | Hosting problems (InfinityFree limits, SSL delay) | Deploy early (iteration 2 start), keep backup in GitHub |
| RK-06 | Autoplay/sound annoys visitors | Sound starts only after pressing Play; volume control; stops when tab is hidden |

## Exclusions
- No login/authentication (no private area is needed, so no restricted content is published).
- No CMS or database, no analytics, no cookies.
- No grades, documents, certificates scans, phone number or home address.
- No copyrighted songs or album artwork.

## Backlog and iterations
| Priority | Item | IDs | Iteration |
|---|---|---|---|
| 1 | Content in 3 languages + language switch | FR-01..07, FR-11, US-02 | 1 |
| 2 | Responsive layout + accessibility basics | NFR-01, NFR-02, US-03, US-06 | 1 |
| 3 | Turntable player + record shelf | FR-09, FR-10, US-04 | 1 |
| 4 | Privacy review of photos and text | NFR-03, US-07 | 1 |
| 5 | Contact links (form ready but hidden, see change below) | FR-08, US-05 | 2 |
| 6 | Deployment on InfinityFree, HTTPS, 404 | FR-12, NFR-04, US-08 | 2 |
| 7 | Testing with another person, AI review, fixes | NFR-08, all AC | 2 |
| 8 | Report, AI evidence, presentation | — | 2 |

**Iteration 1 (1–2 Dec 2026):** requirements, design, first vibe-coded version, automated local checks.
**Iteration 2 (3–6 Dec 2026):** deployment, manual testing, agentic review, corrections, launch evidence.

**Changes during iteration 2:**
- 2026-12-04: FR-10 changed by Mariya - records on the shelf only slide out on hover and no longer change the music.
- 2026-12-05: FR-08 / AC-08 changed - Mariya decided not to publish an e-mail address. Contact is through GitHub and Instagram; the validated form stays in the code, hidden until an e-mail is chosen (review item R-07).
- 2026-12-04/05: defects from real phones (D-13 to D-17) added to the backlog and fixed.

What changed after contact with the teacher is recorded in [08_checkpoints.md](08_checkpoints.md).
